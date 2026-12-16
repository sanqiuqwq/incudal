<script setup lang="ts">
/**
 * BentoGrid —— 移植自 Magic UI 的 BentoGrid
 * 网格容器，配合 BentoItem 使用
 */
interface Props {
  /** 列数（大屏） */
  columns?: 2 | 3 | 4
}

const props = withDefaults(defineProps<Props>(), {
  columns: 3
})
</script>

<template>
  <div
    class="grid grid-cols-1 gap-3 sm:gap-4"
    :class="{
      'md:grid-cols-2': props.columns === 2,
      'md:grid-cols-3': props.columns === 3,
      'md:grid-cols-2 lg:grid-cols-4': props.columns === 4
    }"
  >
    <slot />
  </div>
</template>
