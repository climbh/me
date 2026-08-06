<script setup lang="ts">
import markSvg from "./icon/H.svg?raw";
</script>

<template>
  <span class="author-mark" aria-hidden="true" v-html="markSvg" />
</template>

<style scoped>
.author-mark {
  display: block;
  color: currentColor;
}

.author-mark :deep(svg) {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.author-mark :deep(path) {
  fill: currentColor;
  stroke: currentColor;
  stroke-width: 16;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: author-mark-draw 10s cubic-bezier(0.65, 0, 0.2, 1) 120ms infinite both;
}

@keyframes author-mark-draw {
  0% {
    fill: transparent;
    stroke-dashoffset: 1;
    opacity: 0;
  }

  1.5% {
    opacity: 1;
  }

  13% {
    fill: transparent;
    stroke-width: 16;
    stroke-dashoffset: 0;
  }

  18%,
  100% {
    fill: currentColor;
    stroke-width: 0;
    stroke-dashoffset: 0;
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .author-mark :deep(path) {
    animation: none;
    stroke-width: 0;
    stroke-dashoffset: 0;
  }
}
</style>
