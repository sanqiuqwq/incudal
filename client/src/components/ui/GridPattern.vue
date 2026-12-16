<script setup lang="ts">
/**
 * GridPattern —— 移植自 Magic UI 的 GridPattern
 * 细网格 + 随机高亮格子，常用于首屏/空状态背景
 */
import { computed } from 'vue'

interface Props {
  /** 单元格宽 */
  cellWidth?: number
  /** 单元格高 */
  cellHeight?: number
  /** 高亮格子数量 */
  highlighted?: number
  /** 整体透明度 */
  opacity?: number
}

const props = withDefaults(defineProps<Props>(), {
  cellWidth: 44,
  cellHeight: 44,
  highlighted: 12,
  opacity: 0.5
})

interface Cell {
  x: number
  y: number
  delay: string
}

const cells = computed<Cell[]>(() =>
  Array.from({ length: props.highlighted }, () => ({
    x: Math.floor(Math.random() * 12),
    y: Math.floor(Math.random() * 8),
    delay: `${(Math.random() * 6).toFixed(1)}s`
  }))
)
</script>

<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden" :style="{ opacity: props.opacity }" aria-hidden="true">
    <svg class="h-full w-full">
      <defs>
        <pattern
          :id="`grid-${cellWidth}-${cellHeight}`"
          :width="props.cellWidth"
          :height="props.cellHeight"
          patternUnits="userSpaceOnUse"
        >
          <path
            :d="`M ${props.cellWidth} 0 L 0 0 0 ${props.cellHeight}`"
            fill="none"
            stroke="currentColor"
            stroke-width="0.6"
            class="grid-stroke"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" :fill="`url(#grid-${cellWidth}-${cellHeight})`" />
      <rect
        v-for="(cell, index) in cells"
        :key="index"
        :x="cell.x * props.cellWidth"
        :y="cell.y * props.cellHeight"
        :width="props.cellWidth - 1"
        :height="props.cellHeight - 1"
        class="grid-cell"
        :style="{ animationDelay: cell.delay }"
      />
    </svg>
    <div class="grid-mask"></div>
  </div>
</template>

<style scoped>
.grid-stroke {
  color: rgba(148, 148, 184, 0.28);
}

:global(.light) .grid-stroke {
  color: rgba(40, 40, 80, 0.16);
}

.grid-cell {
  fill: rgba(124, 92, 255, 0.16);
  animation: cellPulse 6s ease-in-out infinite;
}

:global(.light) .grid-cell {
  fill: rgba(109, 74, 255, 0.12);
}

.grid-mask {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 65% 55% at 50% 40%, transparent 25%, var(--bg-primary) 88%);
}

@keyframes cellPulse {

  0%,
  100% {
    opacity: 0.15;
  }

  50% {
    opacity: 0.9;
  }
}

@media (prefers-reduced-motion: reduce) {
  .grid-cell {
    animation: none;
  }
}
</style>
