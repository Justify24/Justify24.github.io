<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { animate, stagger } from 'animejs'
import { useReducedMotion } from '@/composables/useReducedMotion'

const props = withDefaults(
  defineProps<{
    lines: string[]
    tag?: 'h1' | 'h2' | 'h3'
    size?: 'display' | 'subheading'
    immediate?: boolean
  }>(),
  {
    tag: 'h2',
    size: 'subheading',
    immediate: false,
  },
)

const headingRef = ref<HTMLElement | null>(null)
const hasRevealed = ref(false)
const activeCharKey = ref<string | null>(null)
const prefersReduced = useReducedMotion()
let observer: IntersectionObserver | null = null

const fullText = computed(() => props.lines.join(' '))

const tokenizedLines = computed(() =>
  props.lines.map((line, lineIdx) =>
    line.split(' ').map((word, wordIdx) => ({
      key: `${lineIdx}-${wordIdx}`,
      chars: word.split('').map((char, charIdx) => ({
        key: `${lineIdx}-${wordIdx}-${charIdx}`,
        char,
      })),
    })),
  ),
)

function triggerReveal() {
  if (hasRevealed.value || !headingRef.value) return
  hasRevealed.value = true

  const glyphs = headingRef.value.querySelectorAll('.extrude-glyph')
  if (prefersReduced.value) {
    glyphs.forEach((el) => {
      ;(el as HTMLElement).style.opacity = '1'
      ;(el as HTMLElement).style.transform = 'translate3d(0, 0, 0)'
      ;(el as HTMLElement).style.filter = 'blur(0px)'
    })
    return
  }

  animate(glyphs, {
    opacity: [0, 1],
    translateY: ['45%', '0%'],
    filter: ['blur(4px)', 'blur(0px)'],
    duration: 520,
    delay: stagger(18),
    ease: 'out(4)',
  })
}

onMounted(() => {
  if (!headingRef.value) return
  if (props.immediate) {
    triggerReveal()
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        triggerReveal()
        observer?.disconnect()
      }
    },
    { threshold: 0.25 },
  )
  observer.observe(headingRef.value)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <component
    :is="tag"
    ref="headingRef"
    :aria-label="fullText"
    class="m-0 select-none"
    :class="size === 'display' ? 'type-display' : 'type-subheading'"
  >
    <span
      v-for="(words, lineIdx) in tokenizedLines"
      :key="lineIdx"
      aria-hidden="true"
      class="block"
    >
      <span
        v-for="(word, wordIdx) in words"
        :key="word.key"
        class="inline-block overflow-hidden align-top"
      >
        <span
          v-for="item in word.chars"
          :key="item.key"
          class="extrude-glyph cursor-special-char relative inline-block"
          :class="{ 'is-extruded': activeCharKey === item.key }"
          @pointerenter="activeCharKey = item.key"
          @pointerleave="activeCharKey = null"
        >
          <span class="extrude-glyph__shadow" aria-hidden="true">{{ item.char }}</span>
          <span class="extrude-glyph__face">{{ item.char }}</span>
        </span>
        <span v-if="wordIdx < words.length - 1" class="inline-block">&nbsp;</span>
      </span>
    </span>
  </component>
</template>

<style scoped>
.extrude-glyph {
  opacity: 0;
  transform: translate3d(0, 45%, 0);
  will-change: transform, opacity;
}

.extrude-glyph__face {
  position: relative;
  display: inline-block;
  transform: translate3d(0, 0, 0);
  transition: transform 0.16s var(--ease-out-expo), color 0.16s var(--ease-out-expo);
}

.extrude-glyph__shadow {
  position: absolute;
  inset: 0;
  color: var(--accent-signal);
  opacity: 0;
  transform: translate3d(0, 0, 0);
  transition: transform 0.16s var(--ease-out-expo), opacity 0.16s var(--ease-out-expo);
  pointer-events: none;
}

.extrude-glyph.is-extruded .extrude-glyph__face {
  transform: translate3d(-0.06em, -0.08em, 0);
}

.extrude-glyph.is-extruded .extrude-glyph__shadow {
  opacity: 1;
  transform: translate3d(0.05em, 0.05em, 0);
}
</style>
