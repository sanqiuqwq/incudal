<script setup lang="ts">
/**
 * AuroraBackground —— 移植自 ReactBits 的 Aurora 背景
 * 用法：父容器需为 relative + isolate，内容层加 relative z-10
 */
interface Props {
  /** 光晕强度 */
  intensity?: 'subtle' | 'normal' | 'strong'
  /** 是否叠加细网格 */
  grid?: boolean
}

withDefaults(defineProps<Props>(), {
  intensity: 'normal',
  grid: true
})
</script>

<template>
  <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <div
      class="aurora-blob aurora-blob--violet"
      :class="{
        'opacity-50': intensity === 'subtle',
        'opacity-80': intensity === 'normal',
        'opacity-100': intensity === 'strong'
      }"
    ></div>
    <div
      class="aurora-blob aurora-blob--cyan"
      :class="{
        'opacity-40': intensity === 'subtle',
        'opacity-70': intensity === 'normal',
        'opacity-95': intensity === 'strong'
      }"
    ></div>
    <div
      class="aurora-blob aurora-blob--pink"
      :class="{
        'opacity-30': intensity === 'subtle',
        'opacity-60': intensity === 'normal',
        'opacity-90': intensity === 'strong'
      }"
    ></div>

    <div v-if="grid" class="absolute inset-0 grid-background animate-grid-fade"></div>
  </div>
</template>

<style scoped>
.aurora-blob {
  position: absolute;
  border-radius: 9999px;
  filter: blur(90px);
  will-change: transform;
}

.aurora-blob--violet {
  top: -22%;
  left: -12%;
  width: 62%;
  height: 62%;
  background: radial-gradient(circle at 50% 50%, rgba(124, 92, 255, 0.55), transparent 68%);
  animation: auroraDrift 26s ease-in-out infinite alternate;
}

.aurora-blob--cyan {
  top: -14%;
  right: -16%;
  width: 56%;
  height: 56%;
  background: radial-gradient(circle at 50% 50%, rgba(34, 211, 238, 0.42), transparent 68%);
  animation: auroraDrift 34s ease-in-out infinite alternate-reverse;
}

.aurora-blob--pink {
  bottom: -28%;
  left: 26%;
  width: 58%;
  height: 58%;
  background: radial-gradient(circle at 50% 50%, rgba(244, 114, 182, 0.30), transparent 70%);
  animation: auroraDrift 30s ease-in-out infinite alternate;
}

:global(.light) .aurora-blob--violet {
  background: radial-gradient(circle at 50% 50%, rgba(124, 92, 255, 0.22), transparent 68%);
}

:global(.light) .aurora-blob--cyan {
  background: radial-gradient(circle at 50% 50%, rgba(8, 145, 178, 0.16), transparent 68%);
}

:global(.light) .aurora-blob--pink {
  background: radial-gradient(circle at 50% 50%, rgba(219, 39, 119, 0.12), transparent 70%);
}

@keyframes auroraDrift {
  0% {
    transform: translate3d(-4%, -3%, 0) scale(1) rotate(0deg);
  }

  50% {
    transform: translate3d(4%, 5%, 0) scale(1.1) rotate(8deg);
  }

  100% {
    transform: translate3d(-2%, 2%, 0) scale(1.04) rotate(-6deg);
  }
}

@keyframes gridFade {

  0%,
  100% {
    opacity: 0.35;
  }

  50% {
    opacity: 0.75;
  }
}

.animate-grid-fade {
  animation: gridFade 9s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .aurora-blob {
    animation: none;
  }
}
</style>
