<script setup lang="ts">
/**
 * GradientText —— 极光渐变文字
 * 可选流光动画（Magic UI animate-gradient）
 */
interface Props {
  /** 自定义渐变，默认品牌极光渐变 */
  gradient?: string
  /** 是否流光 */
  animate?: boolean
  /** 流光时长（秒） */
  duration?: number
}

const props = withDefaults(defineProps<Props>(), {
  gradient: '',
  animate: false,
  duration: 8
})
</script>

<template>
  <span
    class="gradient-text"
    :class="{ 'gradient-text--animate': props.animate }"
    :style="{
      backgroundImage: props.gradient || undefined,
      '--gradient-duration': `${props.duration}s`
    }"
  >
    <slot />
  </span>
</template>

<style scoped>
.gradient-text {
  background-size: 200% 100%;
  background-position: 0% 50%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

.gradient-text--animate {
  animation: gradientShift var(--gradient-duration, 8s) ease-in-out infinite;
}

@keyframes gradientShift {

  0%,
  100% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }
}
</style>
