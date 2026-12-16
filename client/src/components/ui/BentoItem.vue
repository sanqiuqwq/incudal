<script setup lang="ts">
/**
 * BentoItem —— Bento 网格单元
 * 支持跨列 / 跨行，自带玻璃卡片与顶部高光
 */
import { computed } from 'vue'

interface Props {
  colSpan?: 1 | 2 | 3
  rowSpan?: 1 | 2
  /** 是否使用聚光灯效果 */
  spotlight?: boolean
  /** 无内边距（内容自己控制） */
  flush?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  colSpan: 1,
  rowSpan: 1,
  spotlight: true,
  flush: false
})

const spanClass = computed<string>(() => {
  const col: Record<number, string> = {
    1: '',
    2: 'md:col-span-2',
    3: 'md:col-span-2 lg:col-span-3'
  }
  const row: Record<number, string> = {
    1: '',
    2: 'md:row-span-2'
  }
  return `${col[props.colSpan]} ${row[props.rowSpan]}`.trim()
})
</script>

<template>
  <div
    class="relative overflow-hidden rounded-xl transition-all duration-200"
    :class="[
      spanClass,
      props.flush ? '' : 'p-4 sm:p-5',
      props.spotlight ? 'spotlight-card card-hover' : 'card'
    ]"
  >
    <slot />
  </div>
</template>
