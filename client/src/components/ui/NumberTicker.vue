<script setup lang="ts">
/**
 * NumberTicker —— 移植自 Magic UI 的 NumberTicker
 * 数字从 0 平滑滚动到目标值（值变化时再次滚动）
 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

interface Props {
  value: number
  /** 动画时长（毫秒） */
  duration?: number
  /** 小数位 */
  decimals?: number
  prefix?: string
  suffix?: string
  /** 是否使用千分位 */
  separator?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  duration: 1100,
  decimals: 0,
  prefix: '',
  suffix: '',
  separator: true
})

const display = ref(0)
let frame = 0
let startTime = 0
let fromValue = 0
let toValue = 0

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

function tick(now: number): void {
  const progress = Math.min((now - startTime) / props.duration, 1)
  display.value = fromValue + (toValue - fromValue) * easeOutCubic(progress)
  if (progress < 1) {
    frame = requestAnimationFrame(tick)
  }
}

function animateTo(target: number): void {
  cancelAnimationFrame(frame)
  if (prefersReducedMotion()) {
    display.value = target
    return
  }
  fromValue = display.value
  toValue = target
  startTime = performance.now()
  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  display.value = prefersReducedMotion() ? props.value : 0
  animateTo(props.value)
})

watch(() => props.value, (next) => animateTo(Number.isFinite(next) ? next : 0))

onBeforeUnmount(() => cancelAnimationFrame(frame))

const formatted = computed(() => {
  const safe = Number.isFinite(display.value) ? display.value : 0
  const text = props.separator
    ? safe.toLocaleString('en-US', {
      minimumFractionDigits: props.decimals,
      maximumFractionDigits: props.decimals
    })
    : safe.toFixed(props.decimals)
  return `${props.prefix}${text}${props.suffix}`
})
</script>

<template>
  <span class="tabular-nums">{{ formatted }}</span>
</template>
