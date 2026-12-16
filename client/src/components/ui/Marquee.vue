<script setup lang="ts">
/**
 * Marquee —— 移植自 Magic UI 的 Marquee
 * 无限横向滚动，两侧渐隐
 */
interface Props {
  /** 反向滚动 */
  reverse?: boolean
  /** 一轮时长（秒） */
  duration?: number
  /** 悬停暂停 */
  pauseOnHover?: boolean
  /** 两侧渐隐遮罩 */
  edgeFade?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  reverse: false,
  duration: 32,
  pauseOnHover: true,
  edgeFade: true
})
</script>

<template>
  <div
    class="marquee-root group relative flex overflow-hidden"
    :class="{ 'marquee-fade': props.edgeFade }"
  >
    <div
      class="marquee-track flex w-max items-center"
      :class="{
        'marquee-track--reverse': props.reverse,
        'marquee-track--pause': props.pauseOnHover
      }"
      :style="{ animationDuration: `${props.duration}s` }"
    >
      <slot />
      <slot />
    </div>
  </div>
</template>

<style scoped>
.marquee-fade {
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}

.marquee-track {
  animation-name: marqueeScroll;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform;
}

.marquee-track--reverse {
  animation-direction: reverse;
}

.marquee-track--pause:hover {
  animation-play-state: paused;
}

@keyframes marqueeScroll {
  0% {
    transform: translateX(0);
  }

  100% {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track {
    animation: none;
  }
}
</style>
