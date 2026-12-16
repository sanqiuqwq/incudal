<script setup lang="ts">
/**
 * TiltCard —— 移植自 ReactBits 的 TiltedCard
 * 鼠标跟随的 3D 倾斜 + 高光
 */
import { ref } from 'vue'

interface Props {
  /** 最大倾斜角度 */
  maxTilt?: number
  /** 悬停放大倍数 */
  scale?: number
  /** 是否显示跟随高光 */
  glare?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  maxTilt: 8,
  scale: 1.02,
  glare: true
})

const root = ref<HTMLElement | null>(null)
const rotateX = ref(0)
const rotateY = ref(0)
const hovering = ref(false)
const glareX = ref(50)
const glareY = ref(50)

function handleMove(event: MouseEvent): void {
  const el = root.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const px = (event.clientX - rect.left) / rect.width
  const py = (event.clientY - rect.top) / rect.height
  rotateY.value = (px - 0.5) * props.maxTilt * 2
  rotateX.value = -(py - 0.5) * props.maxTilt * 2
  glareX.value = px * 100
  glareY.value = py * 100
}

function handleEnter(): void {
  hovering.value = true
}

function handleLeave(): void {
  hovering.value = false
  rotateX.value = 0
  rotateY.value = 0
}
</script>

<template>
  <div
    ref="root"
    class="tilt-root"
    :style="{
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${hovering ? props.scale : 1})`
    }"
    @mousemove="handleMove"
    @mouseenter="handleEnter"
    @mouseleave="handleLeave"
  >
    <slot />
    <span
      v-if="props.glare"
      class="tilt-glare"
      :style="{
        opacity: hovering ? 1 : 0,
        background: `radial-gradient(240px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.16), transparent 60%)`
      }"
      aria-hidden="true"
    ></span>
  </div>
</template>

<style scoped>
.tilt-root {
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}

.tilt-glare {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  transition: opacity 0.25s ease;
}

@media (prefers-reduced-motion: reduce) {
  .tilt-root {
    transform: none !important;
  }

  .tilt-glare {
    display: none;
  }
}
</style>
