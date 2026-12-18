<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { animate, stagger } from 'animejs'
import { useReducedMotion } from '@/composables/useReducedMotion'

const containerRef = ref<HTMLElement | null>(null)
const prefersReduced = useReducedMotion()

onMounted(() => {
  if (!containerRef.value || prefersReduced.value) return
  const lines = containerRef.value.querySelectorAll('.grid-line')
  animate(lines, {
    scaleY: [0, 1],
    opacity: [0, 1],
    duration: 900,
    delay: stagger(45),
    ease: 'out(4)',
  })
})
</script>

<template>
  <div
    ref="containerRef"
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0 container-shell"
  >
    <div class="editorial-grid h-full relative">
      <span class="grid-line grid-line--first" />
      <span class="grid-line" />
      <span class="grid-line hidden lg:block" />
      <span class="grid-line hidden lg:block" />
      <span class="grid-line grid-line--end" />
    </div>
  </div>
</template>

<style scoped>
.grid-line {
  position: relative;
  display: block;
  height: 100%;
  border-left: 1px solid var(--grid-line);
  transform-origin: top center;
}

.grid-line--end {
  position: absolute;
  top: 0;
  right: 0;
  width: 1px;
  border-left: none;
  border-right: 1px solid var(--grid-line);
}
</style>
