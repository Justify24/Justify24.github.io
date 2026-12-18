<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    label: string
    href?: string
    download?: boolean | string
    variant?: 'light' | 'dark' | 'signal'
    size?: 'md' | 'lg'
  }>(),
  {
    variant: 'light',
    size: 'md',
  },
)

const isExternal = computed(() => Boolean(props.href?.startsWith('http')))

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const btnRef = ref<HTMLElement | null>(null)
const cursorX = ref(0)
const cursorY = ref(0)
const hovered = ref(false)

const panelVars = computed(() => ({
  '--btn-x': hovered.value ? `${cursorX.value.toFixed(3)}` : '0',
  '--btn-y': hovered.value ? `${cursorY.value.toFixed(3)}` : '0',
}))

function onPointerMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || !btnRef.value) return
  const rect = btnRef.value.getBoundingClientRect()
  const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
  const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
  cursorX.value = Math.max(-1, Math.min(1, nx))
  cursorY.value = Math.max(-1, Math.min(1, ny))
}

function onPointerEnter() {
  hovered.value = true
}

function onPointerLeave() {
  hovered.value = false
  cursorX.value = 0
  cursorY.value = 0
}
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    ref="btnRef"
    :href="href"
    :download="href && download ? (download === true ? '' : download) : undefined"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noreferrer' : undefined"
    :type="href ? undefined : 'button'"
    class="offset-btn group relative inline-block select-none border-0 bg-transparent p-0 text-left no-underline"
    :class="[`offset-btn--${variant}`, `offset-btn--${size}`]"
    :style="panelVars"
    @pointermove="onPointerMove"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @click="emit('click', $event)"
  >
    <span aria-hidden="true" class="offset-btn__base" />
    <span class="offset-btn__panel">
      <span class="offset-btn__label">{{ label }}</span>
      <svg
        aria-hidden="true"
        class="offset-btn__arrow"
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
      >
        <path
          d="M4.5 13.5L13.5 4.5M13.5 4.5H6.5M13.5 4.5V11.5"
          stroke="currentColor"
          stroke-width="1.75"
          stroke-linecap="square"
        />
      </svg>
    </span>
  </component>
</template>

<style scoped>
.offset-btn {
  width: 100%;
}

.offset-btn__base {
  position: absolute;
  inset: 0;
  background-color: var(--ink-primary);
  border: 1px solid var(--ink-primary);
}

.offset-btn__panel {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  border: 1px solid var(--ink-primary);
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  font-weight: 600;
  letter-spacing: -0.01em;
  transform: translate3d(0, 0, 0);
  transition: transform 0.18s var(--ease-out-expo), background-color 0.18s var(--ease-out-expo),
    color 0.18s var(--ease-out-expo);
}

.offset-btn--md .offset-btn__panel {
  padding: 0.55rem 0.7rem;
  gap: 0.4rem;
  font-size: var(--step--1);
}

.offset-btn__label {
  white-space: nowrap;
}

@media (min-width: 640px) {
  .offset-btn--md .offset-btn__panel {
    padding: 1.05rem 1.25rem;
    font-size: var(--step-0);
  }
}

.offset-btn--lg .offset-btn__panel {
  padding: 1.45rem 1.5rem;
  font-size: var(--step-1);
}

.offset-btn--light .offset-btn__panel {
  background-color: var(--bg-canvas);
  color: var(--ink-primary);
}

.offset-btn--dark .offset-btn__panel {
  background-color: var(--ink-primary);
  color: var(--bg-canvas);
  border-color: var(--ink-primary);
}

.offset-btn--dark .offset-btn__base {
  background-color: var(--accent-signal);
  border-color: var(--accent-signal);
}

.offset-btn--signal .offset-btn__panel {
  background-color: var(--accent-signal);
  color: var(--white);
}

.offset-btn__arrow {
  flex-shrink: 0;
  transform: translate3d(0, 0, 0);
  transition: transform 0.18s var(--ease-out-expo);
}

@media (hover: hover) and (pointer: fine) {
  .offset-btn:hover .offset-btn__panel {
    transform: translate3d(
      calc(8px + (var(--btn-x, 0) * -4px)),
      calc(-8px + (var(--btn-y, 0) * -4px)),
      0
    );
  }

  .offset-btn:hover .offset-btn__arrow {
    transform: translate3d(2px, -2px, 0);
  }
}

.offset-btn:active .offset-btn__panel {
  transform: translate3d(0, 0, 0) scale(0.97);
}
</style>
