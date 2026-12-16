<script setup lang="ts">
/**
 * SpotlightCard —— 移植自 ReactBits 的 SpotlightCard
 * 鼠标移动时在卡片内部投射柔和光斑
 */
import { ref } from 'vue'

interface Props {
  /** 光斑半径（px） */
  radius?: number
  /** 光斑颜色 */
  color?: string
}

const props = withDefaults(defineProps<Props>(), {
  radius: 340,
  color: 'rgba(124, 92, 255, 0.16)'
})

const root = ref<HTMLElement | null>(null)

function handleMove(event: MouseEvent): void {
  const el = root.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
  el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
}
</script>

<template>
  <div
    ref="root"
    class="spotlight-card"
    :style="{ '--spot-radius': `${props.radius}px`, '--spot-color': props.color }"
    @mousemove="handleMove"
  >
    <slot />
  </div>
</template>

<style scoped>
.spotlight-card::after {
  background: radial-gradient(
    var(--spot-radius, 340px) circle at var(--spot-x, 50%) var(--spot-y, 0%),
    var(--spot-color, rgba(124, 92, 255, 0.16)),
    transparent 64%
  );
}
</style>
