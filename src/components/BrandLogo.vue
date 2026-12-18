<script setup lang="ts">
withDefaults(
  defineProps<{
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)
</script>

<template>
  <span class="inline-flex items-center gap-2.5 select-none">
    <svg
      aria-hidden="true"
      class="shrink-0"
      :width="compact ? 24 : 34"
      :height="compact ? 24 : 34"
      viewBox="0 0 40 40"
      fill="none"
    >
      <!-- Chamfered dark monogram tile -->
      <path d="M0 0H30L40 10V40H0Z" fill="var(--ink-primary)" />
      <!-- Precision corner accent -->
      <rect x="33" y="0" width="7" height="7" fill="var(--accent-signal)" />
      <!-- Geometric MF monogram with generous inner margin -->
      <path
        d="M8 29V12H11.4L15 18.2L18.6 12H22V29H19V18.3L15 24.9L11 18.3V29H8ZM25.5 29V12H33V15H28.5V18.8H32.4V21.7H28.5V29H25.5Z"
        fill="var(--bg-canvas)"
      />
    </svg>

    <span v-if="!compact" class="flex min-w-0 flex-col text-left">
      <span class="font-display text-sm font-extrabold tracking-tight leading-none text-ink sm:hidden">
        FARHAN
      </span>
      <span class="hidden sm:block font-display text-base font-extrabold tracking-tight leading-none text-ink">
        MUHAMMAD FARHAN
      </span>
      <span class="hidden sm:block mt-0.5 type-mono-meta text-[10px] tracking-wider text-secondary-aa">
        @JUSTIFY24 · DEV
      </span>
    </span>
  </span>
</template>
