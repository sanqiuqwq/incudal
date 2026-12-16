<script setup lang="ts">
/**
 * ShinyText —— 移植自 Magic UI 的 ShinyText
 * 文字表面扫过一道高光
 */
interface Props {
  /** 播放时长（秒） */
  speed?: number
  /** 禁用动画，显示静态高亮 */
  disabled?: boolean
  /** 高光颜色 */
  shineColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  speed: 3,
  disabled: false,
  shineColor: 'rgba(255, 255, 255, 0.85)'
})
</script>

<template>
  <span
    class="shiny-text"
    :class="{ 'shiny-text--static': props.disabled }"
    :style="{
      '--shiny-duration': `${props.speed}s`,
      '--shiny-color': props.shineColor
    }"
  >
    <slot />
  </span>
</template>

<style scoped>
.shiny-text {
  background-image: linear-gradient(
    100deg,
    var(--text-tertiary, #6f6f88) 20%,
    var(--text-primary, #f4f4f8) 42%,
    var(--shiny-color, rgba(255, 255, 255, 0.9)) 50%,
    var(--text-primary, #f4f4f8) 58%,
    var(--text-tertiary, #6f6f88) 80%
  );
  background-size: 220% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  animation: shinySweep var(--shiny-duration, 3s) linear infinite;
}

.shiny-text--static {
  animation: none;
  background-position: 50% center;
}

@keyframes shinySweep {
  0% {
    background-position: 180% center;
  }

  100% {
    background-position: -80% center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .shiny-text {
    animation: none;
    background-position: 50% center;
  }
}
</style>
