<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { PreviewScreen, ProjectItem } from '@/data/portfolio'

const props = withDefaults(
  defineProps<{
    project: ProjectItem
    compact?: boolean
    interactive?: boolean
  }>(),
  {
    compact: false,
    interactive: false,
  },
)

const emit = defineEmits<{
  screenChange: [screen: PreviewScreen]
}>()

const activeIdx = ref(0)

const screens = computed(() => props.project.previewScreens)

const activeScreen = computed<PreviewScreen>(
  () =>
    screens.value[activeIdx.value] ??
    screens.value[0] ?? {
      label: props.project.title,
      image: props.project.previewImage,
      url: props.project.previewUrlLabel,
    },
)

watch(
  () => props.project.id,
  () => {
    activeIdx.value = 0
  },
)

watch(
  activeScreen,
  (screen) => {
    emit('screenChange', screen)
  },
  { immediate: true },
)

const badgeLabel = computed(() => {
  switch (props.project.artwork) {
    case 'iot-farm':
      return 'REACT + LARAVEL'
    case 'fire-alert':
      return 'SIPALHAN'
    case 'photobooth-pos':
      return 'PYTHON .EXE'
    default:
      return 'CODEIGNITER 4'
  }
})
</script>

<template>
  <div class="w-full">
    <div
      class="artwork-stage relative w-full overflow-hidden border border-hairline bg-[#111110] select-none aspect-[16/10]"
    >
      <!-- Window / Browser Chrome Bar -->
      <div
        class="flex h-8 items-center justify-between border-b border-white/15 bg-[#1a1a18] px-3 text-[11px] text-[#f6f5f2]"
      >
        <div class="flex items-center gap-1.5" aria-hidden="true">
          <span class="h-2 w-2 rounded-full bg-[#ef4444]" />
          <span class="h-2 w-2 rounded-full bg-[#eab308]" />
          <span class="h-2 w-2 rounded-full bg-[#22c55e]" />
        </div>

        <div
          class="mx-2 min-w-0 flex-1 truncate rounded bg-white/10 px-2.5 py-0.5 text-center type-mono-meta text-[10px] text-[#f6f5f2]/90"
        >
          {{ activeScreen.url }}
        </div>

        <span
          class="shrink-0 rounded bg-signal px-1.5 py-0.5 type-mono-meta text-[9px] font-semibold text-white"
        >
          {{ badgeLabel }}
        </span>
      </div>

      <!-- Real Captured Application Screenshot -->
      <div class="artwork-viewport relative h-[calc(100%-2rem)] w-full overflow-hidden bg-[#111110]">
        <img
          :src="activeScreen.image"
          :alt="`Tampilan ${activeScreen.label} — ${project.title}`"
          width="1280"
          height="800"
          class="block h-full w-full"
          :class="
            interactive || project.artwork === 'photobooth-pos'
              ? 'object-contain bg-[#181816]'
              : 'object-cover object-top'
          "
        />
      </div>
    </div>

    <div
      v-if="screens.length > 1"
      role="group"
      :aria-label="`Pilih tampilan aplikasi ${project.title}`"
      class="mt-2.5 flex flex-wrap items-center gap-1.5"
    >
      <span class="mr-1 type-mono-meta text-[10px] uppercase text-secondary-aa">Tampilan:</span>
      <button
        v-for="(screen, idx) in screens"
        :key="screen.image"
        type="button"
        :aria-pressed="idx === activeIdx"
        class="border px-2.5 py-1.5 sm:py-1 type-mono-meta text-[11px] font-medium transition-colors duration-150 active:scale-97"
        :class="
          idx === activeIdx
            ? 'border-ink bg-ink text-canvas'
            : 'border-hairline bg-canvas text-ink hover:border-ink'
        "
        @click="activeIdx = idx"
      >
        {{ screen.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.artwork-viewport {
  transform: scale(1);
  transition: transform 0.3s var(--ease-out-expo);
}

.artwork-stage:hover .artwork-viewport {
  transform: scale(1.015);
}
</style>
