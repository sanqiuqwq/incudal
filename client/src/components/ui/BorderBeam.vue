<script setup lang="ts">
/**
 * BorderBeam —— 移植自 Magic UI 的 BorderBeam
 * 沿卡片描边循环流动的渐变光带
 */
interface Props {
  /** 光带宽度（1-4px 视觉最佳） */
  size?: number
  /** 循环时长（秒） */
  duration?: number
  /** 起始颜色 */
  colorFrom?: string
  /** 结束颜色 */
  colorTo?: string
  /** 延迟（秒） */
  delay?: number
  /** 是否只在悬停时显示 */
  hoverOnly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 1,
  duration: 6,
  colorFrom: '#7c5cff',
  colorTo: '#22d3ee',
  delay: 0,
  hoverOnly: false
})
</script>

<template>
  <span
    class="border-beam"
    :class="{ 'border-beam--hover': props.hoverOnly }"
    :style="{
      '--beam-size': `${props.size}px`,
      '--beam-duration': `${props.duration}s`,
      '--beam-delay': `${props.delay}s`,
      '--beam-from': props.colorFrom,
      '--beam-to': props.colorTo
    }"
    aria-hidden="true"
  ></span>
</template>

<style scoped>
.border-beam {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: var(--beam-size, 1px);
  background: linear-gradient(
    90deg,
    transparent 0%,
    transparent 35%,
    var(--beam-from, #7c5cff) 47%,
    var(--beam-to, #22d3ee) 53%,
    transparent 65%,
    transparent 100%
  );
  background-size: 300% 100%;
  animation: borderBeamFlow var(--beam-duration, 6s) linear infinite;
  animation-delay: var(--beam-delay, 0s);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.border-beam--hover {
  opacity: 0;
}

:global(.group:hover) .border-beam--hover,
*:hover>.border-beam--hover {
  opacity: 1;
}

@keyframes borderBeamFlow {
  0% {
    background-position: 150% 0;
  }

  100% {
    background-position: -150% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .border-beam {
    animation: none;
    opacity: 0.5;
  }
}
</style>
