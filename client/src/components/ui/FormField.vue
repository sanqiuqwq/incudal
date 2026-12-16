<script setup lang="ts">
/**
 * FormField —— 表单字段容器
 * 统一标签 / 提示 / 错误文案的间距与层级
 */
interface Props {
  label?: string
  /** 字段说明（错误优先展示） */
  hint?: string
  error?: string
  required?: boolean
  /** 关联的控件 id */
  htmlFor?: string
}

withDefaults(defineProps<Props>(), {
  label: '',
  hint: '',
  error: '',
  required: false,
  htmlFor: ''
})
</script>

<template>
  <div class="form-field">
    <label v-if="label" :for="htmlFor || undefined" class="form-label">
      {{ label }}<span v-if="required" class="ml-1 text-red-400">*</span>
    </label>
    <slot />
    <p v-if="error" class="form-error">{{ error }}</p>
    <p v-else-if="hint" class="form-hint">{{ hint }}</p>
  </div>
</template>
