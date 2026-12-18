<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { PROJECTS, type PreviewScreen, type ProjectItem } from '@/data/portfolio'
import ProjectArtwork from './ProjectArtwork.vue'
import OffsetGridButton from './OffsetGridButton.vue'

const props = defineProps<{
  project: ProjectItem | null
}>()

const emit = defineEmits<{
  close: []
  select: [project: ProjectItem]
  openBrief: [subject: string]
}>()

const closeBtnRef = ref<HTMLButtonElement | null>(null)
const currentScreen = ref<PreviewScreen | null>(null)

const currentIndex = computed(() =>
  props.project ? PROJECTS.findIndex((p) => p.id === props.project?.id) : -1,
)

function stepProject(delta: number) {
  if (currentIndex.value < 0) return
  const nextIdx = (currentIndex.value + delta + PROJECTS.length) % PROJECTS.length
  const next = PROJECTS[nextIdx]
  if (next) emit('select', next)
}

function onKeyDown(e: KeyboardEvent) {
  if (!props.project) return
  if (e.key === 'Escape') emit('close')
  if (e.key === 'ArrowRight') stepProject(1)
  if (e.key === 'ArrowLeft') stepProject(-1)
}

watch(
  () => props.project,
  (val) => {
    document.body.style.overflow = val ? 'hidden' : ''
    currentScreen.value = val?.previewScreens[0] ?? null
    if (val) {
      requestAnimationFrame(() => closeBtnRef.value?.focus())
    }
  },
)

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="panel-fade">
      <div
        v-if="project"
        role="dialog"
        aria-modal="true"
        :aria-label="`Detail proyek: ${project.title}`"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-8"
        @click.self="emit('close')"
      >
        <div
          class="modal-panel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-ink bg-canvas p-4 text-ink sm:p-8"
        >
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
            <div class="flex items-center gap-3 type-mono-meta text-xs text-secondary-aa">
              <span>PROYEK GITHUB {{ project.index }} / {{ String(PROJECTS.length).padStart(2, '0') }}</span>
              <span aria-hidden="true">·</span>
              <span>{{ project.year }}</span>
            </div>

            <div class="flex items-center gap-2">
              <button
                type="button"
                aria-label="Proyek sebelumnya"
                class="border border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-150 hover:border-ink active:scale-97"
                @click="stepProject(-1)"
              >
                Prev
              </button>
              <button
                type="button"
                aria-label="Proyek berikutnya"
                class="border border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-150 hover:border-ink active:scale-97"
                @click="stepProject(1)"
              >
                Next
              </button>
              <button
                ref="closeBtnRef"
                type="button"
                aria-label="Tutup detail proyek"
                class="flex h-9 w-9 items-center justify-center border border-ink bg-ink text-canvas transition-transform duration-150 active:scale-97"
                @click="emit('close')"
              >
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" />
                </svg>
              </button>
            </div>
          </div>

          <div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div class="lg:col-span-7">
              <ProjectArtwork
                :project="project"
                compact
                interactive
                @screen-change="(s) => (currentScreen = s)"
              />
              <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 type-mono-meta text-[11px] text-secondary-aa">
                <span>Tangkapan layar asli isi aplikasi — ganti tab tampilan di atas atau buka gambar penuh.</span>
                <a
                  :href="currentScreen?.image ?? project.previewImage"
                  target="_blank"
                  rel="noreferrer"
                  class="text-ink underline underline-offset-4 hover:text-signal-aa"
                >
                  BUKA GAMBAR PENUH ↗
                </a>
              </div>
            </div>

            <div class="flex flex-col justify-between lg:col-span-5">
              <div>
                <p class="m-0 type-mono-meta text-xs uppercase text-secondary-aa">
                  {{ project.client }}
                </p>
                <h2 class="mt-2 mb-3 type-subtitle text-ink">
                  {{ project.title }}
                </h2>
                <p class="m-0 text-sm leading-relaxed text-ink/85">
                  {{ project.summary }}
                </p>

                <h3 class="mt-6 mb-2 type-mono-meta text-xs uppercase text-secondary-aa">
                  STACK &amp; DELIVERABLES
                </h3>
                <ul class="m-0 flex flex-wrap gap-1.5 list-none p-0">
                  <li
                    v-for="item in project.deliverables"
                    :key="item"
                    class="border border-hairline bg-surface px-2.5 py-1 text-xs font-medium"
                  >
                    {{ item }}
                  </li>
                </ul>
              </div>

              <div class="mt-6 border-t border-hairline pt-5">
                <dl class="mb-5 grid grid-cols-3 gap-2">
                  <div v-for="metric in project.metrics" :key="metric.label">
                    <dt class="type-mono-meta text-[11px] uppercase text-secondary-aa">
                      {{ metric.label }}
                    </dt>
                    <dd class="m-0 mt-0.5 font-display text-lg font-bold tabular-nums">
                      {{ metric.value }}
                    </dd>
                  </div>
                </dl>

                <div class="space-y-3">
                  <OffsetGridButton
                    label="Lihat di GitHub"
                    :href="project.repoUrl"
                    variant="dark"
                  />
                  <div class="flex flex-wrap items-center justify-between gap-2 text-xs type-mono-meta">
                    <a
                      v-if="project.liveUrl"
                      :href="project.liveUrl"
                      target="_blank"
                      rel="noreferrer"
                      class="text-signal-aa underline underline-offset-4 hover:text-ink"
                    >
                      BUKA PREVIEW LIVE ↗
                    </a>
                    <button
                      type="button"
                      class="border-0 bg-transparent p-0 text-ink underline underline-offset-4 hover:text-signal-aa"
                      @click="emit('openBrief', `Diskusi proyek ${project.title}`)"
                    >
                      TANYA PROYEK INI
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-panel {
  overscroll-behavior: contain;
}
</style>
