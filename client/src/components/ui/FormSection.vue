<script setup lang="ts">
/**
 * FormSection —— 表单分区卡片
 * 玻璃质感分区 + 渐变竖条标题，用于配置/编辑类页面
 *
 * 用法：
 * <FormSection title="基础配置" description="修改后需保存生效">
 *   <template #actions><button class="btn-primary">保存</button></template>
 *   <FormField label="用户名"><input class="input" /></FormField>
 * </FormSection>
 */
interface Props {
  title?: string
  description?: string
}

defineProps<Props>()
</script>

<template>
  <section class="form-section">
    <header v-if="title || $slots.actions" class="form-section-head">
      <div class="min-w-0">
        <h2 v-if="title" class="form-section-title">{{ title }}</h2>
        <p v-if="description" class="form-section-desc">{{ description }}</p>
      </div>
      <div v-if="$slots.actions" class="flex flex-shrink-0 items-center gap-2">
        <slot name="actions" />
      </div>
    </header>
    <div :class="title || $slots.actions ? 'mt-5' : ''">
      <slot />
    </div>
  </section>
</template>
