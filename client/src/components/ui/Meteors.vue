<script setup lang="ts">
/**
 * Meteors —— 移植自 Magic UI 的 Meteors
 * 斜向划过的流星雨装饰
 */
import { computed } from 'vue'

interface Props {
  /** 流星数量 */
  number?: number
}

const props = withDefaults(defineProps<Props>(), {
  number: 14
})

interface Meteor {
  left: string
  delay: string
  duration: string
}

const meteors = computed<Meteor[]>(() =>
  Array.from({ length: props.number }, (_, index) => ({
    left: `${(index / props.number) * 100 + Math.random() * 6}%`,
    delay: `${Math.random() * 5}s`,
    duration: `${4 + Math.random() * 4}s`
  }))
)
</script>

<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <span
      v-for="(meteor, index) in meteors"
      :key="index"
      class="meteor"
      :style="{ left: meteor.left, animationDelay: meteor.delay, animationDuration: meteor.duration }"
    ></span>
  </div>
</template>

<style scoped>
.meteor {
  position: absolute;
  top: -6%;
  width: 2px;
  height: 2px;
  border-radius: 9999px;
  background: #22d3ee;
  box-shadow: 0 0 0 1px rgba(34, 211, 238, 0.2), 0 0 10px 2px rgba(34, 211, 238, 0.55);
  animation-name: meteorFall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.meteor::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  width: 90px;
  height: 1px;
  transform: translateY(-50%);
  background: linear-gradient(90deg, rgba(34, 211, 238, 0.85), transparent);
}

:global(.light) .meteor {
  background: #7c5cff;
  box-shadow: 0 0 0 1px rgba(124, 92, 255, 0.15), 0 0 10px 2px rgba(124, 92, 255, 0.35);
}

:global(.light) .meteor::before {
  background: linear-gradient(90deg, rgba(124, 92, 255, 0.6), transparent);
}

@keyframes meteorFall {
  0% {
    transform: rotate(215deg) translate3d(0, 0, 0);
    opacity: 0;
  }

  12% {
    opacity: 1;
  }

  75% {
    opacity: 0.9;
  }

  100% {
    transform: rotate(215deg) translate3d(-620px, 0, 0);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .meteor {
    display: none;
  }
}
</style>
