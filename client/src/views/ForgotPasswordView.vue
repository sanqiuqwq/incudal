<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/stores/theme'
import { useToast } from '@/stores/toast'
import TurnstileWidget from '@/components/TurnstileWidget.vue'
import AuroraBackground from '@/components/ui/AuroraBackground.vue'
import BorderBeam from '@/components/ui/BorderBeam.vue'
import api from '@/api'
import { useBrand } from '@/composables/useBrand'

const router = useRouter()
const { t } = useI18n()
const themeStore = useThemeStore()
const toast = useToast()
const brand = useBrand()

const email = ref<string>('')
const code = ref<string>('')
const loading = ref<boolean>(false)
const sendingCode = ref<boolean>(false)
const error = ref<string>('')
const success = ref<string>('')
const step = ref<'email' | 'verify'>('email')

// Turnstile 验证
const turnstileEnabled = ref<boolean>(false)
const turnstileSiteKey = ref<string>('')
const turnstileToken = ref<string>('')
const turnstileRef = ref<InstanceType<typeof TurnstileWidget> | null>(null)

onMounted(async (): Promise<void> => {
  try {
    const configResponse = await api.systemConfig.getPublic()
    turnstileEnabled.value = configResponse.turnstileEnabled || false
    turnstileSiteKey.value = configResponse.turnstileSiteKey || ''
  } catch (e) {
    console.error('Failed to load config:', e)
  }
})

function onTurnstileExpire() {
  turnstileToken.value = ''
}

async function sendVerificationCode(): Promise<void> {
  if (!email.value || !email.value.includes('@')) {
    error.value = t('auth.invalidEmail')
    return
  }

  if (turnstileEnabled.value && !turnstileToken.value) {
    error.value = t('auth.turnstileRequired')
    return
  }

  sendingCode.value = true
  error.value = ''
  success.value = ''

  try {
    await api.auth.sendForgotPasswordCode(email.value, turnstileEnabled.value ? turnstileToken.value : undefined)
    success.value = t('auth.forgotPassword.codeSent')
    step.value = 'verify'
    // Reset turnstile
    if (turnstileRef.value) {
      turnstileRef.value.reset?.()
    }
    turnstileToken.value = ''
  } catch (err: any) {
    error.value = err?.message || t('common.error')
    // Reset turnstile on error
    if (turnstileRef.value) {
      turnstileRef.value.reset?.()
    }
    turnstileToken.value = ''
  } finally {
    sendingCode.value = false
  }
}

async function resetPassword(): Promise<void> {
  if (!code.value || code.value.length !== 6) {
    error.value = t('auth.invalidCode')
    return
  }

  if (turnstileEnabled.value && !turnstileToken.value) {
    error.value = t('auth.turnstileRequired')
    return
  }

  loading.value = true
  error.value = ''
  success.value = ''

  try {
    const response = await api.auth.resetPassword(
      email.value,
      code.value,
      turnstileEnabled.value ? turnstileToken.value : undefined
    )
    
    toast.success(t('auth.forgotPassword.resetSuccess'))
    
    // 如果取消了2FA，显示提示
    if (response.twoFactorDisabled) {
      toast.info(t('auth.forgotPassword.twoFactorDisabled'))
    }
    
    // 跳转到登录页面
    setTimeout(() => {
      router.push('/login')
    }, 2000)
  } catch (err: any) {
    error.value = err?.message || t('common.error')
    // Reset turnstile on error
    if (turnstileRef.value) {
      turnstileRef.value.reset?.()
    }
    turnstileToken.value = ''
  } finally {
    loading.value = false
  }
}

function backToEmail() {
  step.value = 'email'
  code.value = ''
  error.value = ''
  success.value = ''
  if (turnstileRef.value) {
    turnstileRef.value.reset?.()
  }
  turnstileToken.value = ''
}
</script>

<template>
  <div class="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
    <AuroraBackground intensity="subtle" />

    <div class="relative z-10 w-full max-w-[26rem]">
      <!-- 品牌区 -->
      <div class="mb-8 text-center">
        <div class="relative mx-auto mb-4 inline-flex">
          <span class="absolute inset-0 rounded-2xl bg-aurora-gradient opacity-50 blur-xl"></span>
          <img
            :src="brand.brandLogoUrl"
            :alt="brand.brandName"
            class="relative h-14 w-14 rounded-2xl object-cover ring-1 ring-white/20"
          />
        </div>
        <h2 class="text-lg font-semibold tracking-tight text-themed">{{ $t('auth.forgotPassword.title') }}</h2>
        <p class="mt-1.5 text-sm text-themed-muted">{{ $t('auth.forgotPassword.subtitle') }}</p>
      </div>

      <!-- 表单：玻璃卡片 -->
      <div class="relative overflow-hidden rounded-2xl">
        <BorderBeam :duration="9" :size="1" />
        <div class="card relative p-6">
          <!-- 步骤1：输入邮箱 -->
          <form v-if="step === 'email'" class="space-y-4" @submit.prevent="sendVerificationCode">
            <div>
              <label class="mb-1.5 block text-sm text-themed-secondary">{{ $t('auth.email') }}</label>
              <input
                v-model="email"
                type="email"
                class="input"
                :placeholder="$t('auth.emailPlaceholder')"
                autocomplete="email"
                required
              />
            </div>

            <TurnstileWidget
              v-if="turnstileEnabled && turnstileSiteKey"
              ref="turnstileRef"
              v-model="turnstileToken"
              :site-key="turnstileSiteKey"
              :theme="themeStore.isDark ? 'dark' : 'light'"
              @expire="onTurnstileExpire"
            />

            <div
              v-if="error"
              class="rounded-lg border border-red-500/25 bg-red-500/10 px-3 py-2 text-sm text-red-400"
            >{{ error }}</div>

            <div
              v-if="success"
              class="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-400"
            >{{ success }}</div>

            <button type="submit" :disabled="sendingCode" class="btn-primary w-full">
              {{ sendingCode ? $t('common.sending') : $t('auth.forgotPassword.sendCode') }}
            </button>

            <button type="button" class="btn-ghost w-full" @click="router.push('/login')">
              {{ $t('common.back') }}
            </button>
          </form>

          <!-- 步骤2：验证码验证 -->
          <form v-else class="space-y-4" @submit.prevent="resetPassword">
            <div>
              <label class="mb-1.5 block text-sm text-themed-secondary">{{ $t('auth.email') }}</label>
              <input :value="email" type="email" class="input opacity-70" disabled />
            </div>

            <div>
              <label class="mb-1.5 block text-sm text-themed-secondary">{{ $t('auth.verificationCode') }}</label>
              <input
                v-model="code"
                type="text"
                maxlength="6"
                class="input tracking-[0.3em]"
                :placeholder="$t('auth.verificationCodePlaceholder')"
                autocomplete="one-time-code"
                required
              />
              <p class="mt-1 text-xs text-themed-muted">{{ $t('auth.forgotPassword.codeHint') }}</p>
            </div>

            <TurnstileWidget
              v-if="turnstileEnabled && turnstileSiteKey"
              ref="turnstileRef"
              v-model="turnstileToken"
              :site-key="turnstileSiteKey"
              :theme="themeStore.isDark ? 'dark' : 'light'"
              @expire="onTurnstileExpire"
            />

            <div
              v-if="error"
              class="rounded-lg border border-red-500/25 bg-red-500/10 px-3 py-2 text-sm text-red-400"
            >{{ error }}</div>

            <div
              v-if="success"
              class="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-400"
            >{{ success }}</div>

            <button type="submit" :disabled="loading" class="btn-primary w-full">
              {{ loading ? $t('common.processing') : $t('auth.forgotPassword.resetPassword') }}
            </button>

            <button type="button" class="btn-ghost w-full" @click="backToEmail">
              {{ $t('common.back') }}
            </button>
          </form>
        </div>
      </div>

      <p class="mt-6 text-center text-sm text-themed-muted">
        {{ $t('auth.rememberPassword') }}
        <RouterLink to="/login" class="link-primary font-medium">{{ $t('auth.login') }}</RouterLink>
      </p>
    </div>
  </div>
</template>
