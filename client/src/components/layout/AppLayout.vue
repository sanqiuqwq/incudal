<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme'
import { useInboxStore } from '@/stores/inbox'
import { supportedLocales, setLocale, type Locale } from '@/locales'
import { useBrand } from '@/composables/useBrand'
import SideNav from './SideNav.vue'
import UserAvatar from '@/components/UserAvatar.vue'
import NotificationBell from '@/components/NotificationBell.vue'

const router = useRouter()
const route = useRoute()
const { locale } = useI18n()

// 分栏布局页面：左栏独立滚动，右栏固定
const isSplitPane = computed(() => route.name === 'instance-create')
const authStore = useAuthStore()
const themeStore = useThemeStore()
const inboxStore = useInboxStore()
const brand = useBrand()
const langMenuOpen = ref(false)
const langMenuRef = ref<HTMLElement | null>(null)
const sidebarCollapsed = ref<boolean>(false)
const mobileMenuOpen = ref<boolean>(false)
const userMenuOpen = ref<boolean>(false)
const userMenuRef = ref<HTMLElement | null>(null)

async function handleLogout(): Promise<void> {
  userMenuOpen.value = false
  inboxStore.stopPolling()
  await authStore.logout()
  router.push('/login')
}

const { t } = useI18n()

function getThemeTooltip(): string {
  switch (themeStore.mode) {
    case 'dark': return t('theme.dark')
    case 'light': return t('theme.light')
    default: return t('theme.system')
  }
}

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

function toggleUserMenu() {
  userMenuOpen.value = !userMenuOpen.value
}

function navigateTo(path: string) {
  router.push(path)
  userMenuOpen.value = false
}

function handleClickOutside(event: MouseEvent) {
  if (userMenuRef.value && !userMenuRef.value.contains(event.target as Node)) {
    userMenuOpen.value = false
  }
  if (langMenuRef.value && !langMenuRef.value.contains(event.target as Node)) {
    langMenuOpen.value = false
  }
}

function toggleLangMenu() {
  langMenuOpen.value = !langMenuOpen.value
}

async function changeLocale(code: Locale) {
  await setLocale(code)
  langMenuOpen.value = false
}

function getCurrentLocaleShort(): string {
  switch (locale.value) {
    case 'zh-CN':
      return '简'
    case 'zh-TW':
      return '繁'
    case 'en':
    default:
      return 'EN'
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  // 启动站内信轮询
  inboxStore.startPolling()
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <div class="relative isolate h-screen flex overflow-hidden bg-[color:var(--bg-primary)]">
    <!-- 顶部极光氛围 -->
    <div class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 overflow-hidden">
      <div class="absolute -top-32 left-[12%] h-64 w-[38rem] rounded-full bg-brand-500/20 blur-[120px]"></div>
      <div class="absolute -top-24 right-[8%] h-56 w-[30rem] rounded-full bg-aurora-cyan/15 blur-[120px]"></div>
    </div>

    <!-- 侧边导航 -->
    <SideNav
      :collapsed="sidebarCollapsed"
      :mobile-open="mobileMenuOpen"
      @close-mobile="closeMobileMenu"
    />

    <!-- 主内容区 -->
    <div class="flex-1 flex flex-col min-w-0 h-full">
      <!-- 顶部栏：毛玻璃 -->
      <header class="relative z-30 h-14 flex flex-shrink-0 items-center justify-between gap-2 px-3 md:px-6 border-b border-[color:var(--border-color)] bg-[color:var(--glass)] backdrop-blur-2xl">
        <!-- 底部渐变发丝线 -->
        <span class="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent"></span>

        <div class="flex items-center gap-1.5 md:gap-3">
          <!-- 移动端：汉堡菜单 -->
          <button
            class="icon-btn md:hidden"
            :aria-label="t('nav.openMenu')"
            @click="toggleMobileMenu"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <!-- 桌面端：折叠侧栏 -->
          <button
            class="icon-btn hidden md:inline-flex"
            :aria-label="t('nav.collapseSidebar')"
            @click="sidebarCollapsed = !sidebarCollapsed"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <!-- 移动端 Logo -->
          <div class="md:hidden flex items-center gap-2">
            <span class="relative inline-flex h-7 w-7 items-center justify-center overflow-hidden rounded-lg bg-aurora-gradient">
              <img :src="brand.brandLogoUrl" :alt="brand.brandName" class="h-7 w-7 object-cover" />
            </span>
            <span class="font-semibold text-sm text-themed">{{ brand.brandName }}</span>
          </div>
        </div>

        <!-- 右侧操作区 -->
        <div class="flex items-center gap-1 md:gap-2">
          <!-- 终端管理入口 -->
          <button
            class="icon-btn"
            :title="t('nav.terminal')"
            :aria-label="t('nav.terminal')"
            @click="router.push('/terminal')"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>

          <!-- 站内信铃铛 -->
          <NotificationBell />

          <!-- 主题切换 -->
          <button
            class="icon-btn relative group"
            :title="getThemeTooltip()"
            :aria-label="t('nav.toggleTheme')"
            @click="themeStore.toggleTheme"
          >
            <svg v-if="themeStore.mode === 'dark'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
            <svg v-else-if="themeStore.mode === 'light'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>

            <span class="dropdown-menu absolute top-full right-0 mt-2 hidden md:block whitespace-nowrap px-2 py-1 text-xs opacity-0 pointer-events-none transition-opacity group-hover:opacity-100">
              {{ getThemeTooltip() }}
            </span>
          </button>

          <!-- 语言切换 -->
          <div ref="langMenuRef" class="relative">
            <button
              class="icon-btn text-xs font-semibold tracking-wide"
              :title="$t('language.' + (locale === 'zh-CN' ? 'zh' : 'en'))"
              :aria-label="t('nav.toggleLanguage')"
              @click.stop="toggleLangMenu"
            >
              {{ getCurrentLocaleShort() }}
            </button>

            <Transition
              enter-active-class="transition ease-out duration-150"
              enter-from-class="transform opacity-0 scale-95 origin-top-right"
              enter-to-class="transform opacity-100 scale-100 origin-top-right"
              leave-active-class="transition ease-in duration-100"
              leave-from-class="transform opacity-100 scale-100 origin-top-right"
              leave-to-class="transform opacity-0 scale-95 origin-top-right"
            >
              <div
                v-if="langMenuOpen"
                class="dropdown-menu absolute right-0 mt-2 w-40 p-1 z-50"
              >
                <button
                  v-for="langItem in supportedLocales"
                  :key="langItem.code"
                  class="dropdown-item w-full flex items-center justify-between rounded-md"
                  :class="{ active: locale === langItem.code }"
                  @click="changeLocale(langItem.code)"
                >
                  {{ langItem.name }}
                  <svg v-if="locale === langItem.code" class="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </button>
              </div>
            </Transition>
          </div>

          <!-- 用户菜单 -->
          <div ref="userMenuRef" class="relative">
            <button
              class="group flex items-center gap-2 rounded-full border border-[color:var(--glass-border)] bg-[color:var(--glass)] py-1 pl-1 pr-2 transition-all duration-150 hover:border-brand-500/40 hover:bg-[color:var(--glass-strong)]"
              @click.stop="toggleUserMenu"
            >
              <span class="relative inline-flex h-7 w-7 items-center justify-center overflow-hidden rounded-full ring-1 ring-white/10">
                <UserAvatar
                  :username="authStore.user?.username || ''"
                  :email="authStore.user?.email"
                  :avatar-style="authStore.user?.avatarStyle || 'bigSmile'"
                  :size="28"
                />
              </span>
              <span class="hidden sm:block max-w-[9rem] truncate text-sm font-medium text-themed">{{ authStore.user?.username }}</span>
              <svg class="hidden sm:block w-4 h-4 text-themed-muted transition-transform duration-200" :class="userMenuOpen ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <Transition
              enter-active-class="transition ease-out duration-150"
              enter-from-class="transform opacity-0 scale-95 origin-top-right"
              enter-to-class="transform opacity-100 scale-100 origin-top-right"
              leave-active-class="transition ease-in duration-100"
              leave-from-class="transform opacity-100 scale-100 origin-top-right"
              leave-to-class="transform opacity-0 scale-95 origin-top-right"
            >
              <div
                v-if="userMenuOpen"
                class="dropdown-menu absolute right-0 mt-2 w-52 p-1 z-50"
              >
                <div class="px-3 py-2">
                  <div class="truncate text-sm font-medium text-themed">{{ authStore.user?.username }}</div>
                  <div v-if="authStore.user?.email" class="truncate text-xs text-themed-muted">{{ authStore.user?.email }}</div>
                </div>
                <div class="my-1 h-px bg-[color:var(--border-color)]"></div>
                <button class="dropdown-item w-full flex items-center gap-3 rounded-md" @click="navigateTo('/profile')">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  {{ $t('userMenu.profile') }}
                </button>
                <button class="dropdown-item w-full flex items-center gap-3 rounded-md" @click="navigateTo('/instances')">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
                  </svg>
                  {{ $t('userMenu.myInstances') }}
                </button>
                <div class="my-1 h-px bg-[color:var(--border-color)]"></div>
                <button
                  class="dropdown-item w-full flex items-center gap-3 rounded-md text-red-400 hover:text-red-300"
                  @click="handleLogout"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  {{ $t('userMenu.logout') }}
                </button>
              </div>
            </Transition>
          </div>
        </div>
      </header>

      <!-- 页面内容 -->
      <main
        class="flex-1 p-4 md:p-6 xl:px-14 2xl:px-24"
        :class="isSplitPane ? 'overflow-auto lg:overflow-hidden' : 'overflow-auto'"
      >
        <div class="w-full mx-auto" :class="isSplitPane ? 'lg:h-full' : ''">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 2.25rem;
  min-width: 2.25rem;
  padding: 0 0.5rem;
  border-radius: 0.6rem;
  border: 1px solid transparent;
  color: var(--text-secondary);
  transition: color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
}

.icon-btn:hover {
  color: var(--text-primary);
  background: var(--glass);
  border-color: var(--glass-border);
}
</style>
