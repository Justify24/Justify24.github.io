<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { FILTER_CATEGORIES, PROJECTS, type ProjectItem, type WorkCategory } from '@/data/portfolio'
import { useReducedMotion } from '@/composables/useReducedMotion'
import ProjectArtwork from './ProjectArtwork.vue'
import OffsetGridButton from './OffsetGridButton.vue'

const emit = defineEmits<{
  selectProject: [project: ProjectItem]
}>()

const CYCLE_MS = 3500

const selectedFilter = ref<'Semua' | WorkCategory>('Semua')
const activeIndex = ref(0)
const isPaused = ref(false)
const timerSeed = ref(0)
const previewStageRef = ref<HTMLElement | null>(null)
const prefersReduced = useReducedMotion()

let cycleTimer: number | null = null

const categoryCounts = computed(() => {
  const counts: Record<string, number> = { Semua: PROJECTS.length }
  for (const cat of FILTER_CATEGORIES) {
    if (cat !== 'Semua') {
      counts[cat] = PROJECTS.filter((p) => p.categories.includes(cat)).length
    }
  }
  return counts
})

const filteredProjects = computed(() => {
  if (selectedFilter.value === 'Semua') return PROJECTS
  return PROJECTS.filter((p) => p.categories.includes(selectedFilter.value as WorkCategory))
})

const activeProject = computed(
  () => filteredProjects.value[activeIndex.value] ?? filteredProjects.value[0],
)

function formatCount(n: number): string {
  return String(n).padStart(2, '0')
}

function syncFilterToUrl(cat: 'Semua' | WorkCategory) {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  if (cat === 'Semua') {
    url.searchParams.delete('filter')
  } else {
    url.searchParams.set('filter', cat)
  }
  window.history.replaceState({}, '', url.toString())
}

function setFilter(cat: 'Semua' | WorkCategory) {
  selectedFilter.value = cat
  activeIndex.value = 0
  timerSeed.value++
  syncFilterToUrl(cat)
  restartCycle()
}

function activateProject(index: number) {
  activeIndex.value = index
  timerSeed.value++
}

function handleRowClick(project: ProjectItem, idx: number) {
  const isFinePointer =
    typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
  if (!isFinePointer && idx !== activeIndex.value) {
    activateProject(idx)
    isPaused.value = true
    stopCycle()
    previewStageRef.value?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    return
  }
  emit('selectProject', project)
}

function stopCycle() {
  if (cycleTimer !== null) {
    window.clearInterval(cycleTimer)
    cycleTimer = null
  }
}

function restartCycle() {
  stopCycle()
  if (prefersReduced.value || isPaused.value || filteredProjects.value.length <= 1) return

  cycleTimer = window.setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % filteredProjects.value.length
    timerSeed.value++
  }, CYCLE_MS)
}

function handleGridEnter() {
  isPaused.value = true
  stopCycle()
}

function handleGridLeave() {
  isPaused.value = false
  timerSeed.value++
  restartCycle()
}

watch(prefersReduced, () => {
  if (prefersReduced.value) {
    stopCycle()
  } else {
    restartCycle()
  }
})

onMounted(() => {
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('filter')
    const match = FILTER_CATEGORIES.find(
      (cat) => cat.toLowerCase() === (param ?? '').toLowerCase(),
    )
    if (match) selectedFilter.value = match
  }

  restartCycle()
})

onUnmounted(() => {
  stopCycle()
})
</script>

<template>
  <section id="work" aria-labelledby="work-heading" class="relative z-10 py-14 sm:py-20">
    <div class="container-shell">
      <!-- Filter Header + Full-Width Wrapped Category Pills -->
      <div class="mb-8 border-b border-hairline pb-6">
        <div class="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="work-heading" class="m-0 type-mono-meta text-xs uppercase text-secondary-aa">
            PROYEK DISEMATKAN GITHUB ({{ formatCount(filteredProjects.length) }})
          </h2>
          <span class="type-mono-meta text-xs text-secondary-aa">
            {{ isPaused || prefersReduced ? 'JEDA' : 'AUTO-CYCLE 3.5S' }}
          </span>
        </div>

        <div
          role="region"
          aria-label="Filter proyek berdasarkan kategori"
          class="flex flex-wrap items-center gap-2 select-none"
        >
          <button
            v-for="cat in FILTER_CATEGORIES"
            :key="cat"
            type="button"
            :aria-pressed="selectedFilter === cat"
            class="filter-pill inline-flex items-center gap-2 border px-3 py-2 text-xs font-medium transition-colors duration-150 active:scale-97 sm:px-4 sm:py-2 sm:text-sm"
            :class="
              selectedFilter === cat
                ? 'border-ink bg-ink text-canvas'
                : 'border-hairline bg-canvas text-ink hover:border-ink'
            "
            @click="setFilter(cat)"
          >
            <span>{{ cat }}</span>
            <span
              class="type-mono-meta text-xs"
              :class="selectedFilter === cat ? 'text-canvas/85' : 'text-secondary-aa'"
            >
              {{ formatCount(categoryCounts[cat] ?? 0) }}
            </span>
          </button>
        </div>
      </div>

      <!-- 2-Column Split Showcase: Left Pinned Repo List + Right Sticky Live Preview -->
      <div
        class="editorial-grid items-start gap-y-10"
        @mouseenter="handleGridEnter"
        @mouseleave="handleGridLeave"
        @focusin="handleGridEnter"
        @focusout="handleGridLeave"
      >
        <!-- Left Column: Interactive Project Rows -->
        <div class="col-span-2 lg:pr-6">
          <ul class="m-0 list-none border-t border-hairline p-0">
            <li
              v-for="(project, idx) in filteredProjects"
              :key="project.id"
              class="relative border-b border-hairline"
              :style="{ animationDelay: `${Math.min(idx * 40, 280)}ms` }"
            >
              <!-- 3.5s Progress Timer Fill (GPU scaleX only) -->
              <span
                v-if="idx === activeIndex && !isPaused && !prefersReduced && filteredProjects.length > 1"
                :key="`${project.id}-${timerSeed}`"
                aria-hidden="true"
                class="timer-fill pointer-events-none absolute inset-0 bg-surface"
              />

              <button
                type="button"
                class="project-row relative z-10 flex w-full items-center justify-between gap-4 border-0 bg-transparent px-2 py-4 text-left sm:py-5"
                :class="idx === activeIndex ? 'is-active text-ink' : 'text-muted-aa hover:text-ink'"
                @mouseenter="activateProject(idx)"
                @focus="activateProject(idx)"
                @click="handleRowClick(project, idx)"
              >
                <span class="flex min-w-0 items-baseline gap-3 sm:gap-5">
                  <span class="type-mono-meta text-xs shrink-0 text-secondary-aa">
                    {{ project.index }}
                  </span>
                  <span class="project-row__title truncate">
                    {{ project.title }}
                  </span>
                </span>

                <span class="flex shrink-0 items-center gap-3">
                  <span class="hidden sm:inline type-mono-meta text-xs text-secondary-aa">
                    {{ project.year }}
                  </span>
                  <svg
                    aria-hidden="true"
                    class="project-row__arrow"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M6 18L18 6M18 6H9M18 6V15"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="square"
                    />
                  </svg>
                </span>
              </button>
            </li>
          </ul>
        </div>

        <!-- Right Column: Sticky Preview Stage -->
        <div ref="previewStageRef" class="col-span-2 lg:sticky lg:top-24 lg:pl-6">
          <Transition name="panel-fade" mode="out-in">
            <article v-if="activeProject" :key="activeProject.id" class="glass-box p-4 sm:p-6">
              <ProjectArtwork :project="activeProject" />
              <p class="m-0 mt-2 type-mono-meta text-[11px] text-secondary-aa">
                Tangkapan layar asli isi aplikasi — ganti tab tampilan di atas atau ketuk proyek aktif / "Lihat Detail Proyek" untuk memperbesar.
              </p>

              <div class="mt-5 flex flex-wrap items-start justify-between gap-4">
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <span
                      v-for="cat in activeProject.categories"
                      :key="cat"
                      class="border border-hairline bg-canvas px-2.5 py-1 text-xs font-medium text-ink"
                    >
                      {{ cat }}
                    </span>
                  </div>
                  <h3 class="mt-3 mb-1.5 type-subtitle text-ink">
                    {{ activeProject.title }}
                  </h3>
                  <p class="m-0 text-sm text-ink/80 sm:text-base max-w-prose">
                    {{ activeProject.summary }}
                  </p>
                </div>
              </div>

              <!-- Key Stack Metrics Row -->
              <dl class="mt-5 grid grid-cols-3 gap-3 border-t border-hairline pt-4">
                <div v-for="metric in activeProject.metrics" :key="metric.label">
                  <dt class="type-mono-meta text-[11px] uppercase text-secondary-aa">
                    {{ metric.label }}
                  </dt>
                  <dd class="m-0 mt-0.5 font-display text-xl font-bold text-ink tabular-nums">
                    {{ metric.value }}
                  </dd>
                </div>
              </dl>

              <div class="mt-5 flex flex-col gap-3">
                <OffsetGridButton
                  label="Lihat Detail Proyek"
                  variant="dark"
                  @click="emit('selectProject', activeProject)"
                />
                <div class="flex flex-wrap items-center gap-4 pt-1 text-xs type-mono-meta">
                  <a
                    :href="activeProject.repoUrl"
                    target="_blank"
                    rel="noreferrer"
                    class="text-ink underline underline-offset-4 hover:text-signal-aa"
                  >
                    REPO GITHUB ↗
                  </a>
                  <a
                    v-if="activeProject.liveUrl"
                    :href="activeProject.liveUrl"
                    target="_blank"
                    rel="noreferrer"
                    class="text-signal-aa underline underline-offset-4 hover:text-ink"
                  >
                    PREVIEW LIVE ↗
                  </a>
                </div>
              </div>
            </article>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.timer-fill {
  transform-origin: left center;
  animation: row-progress 3500ms linear forwards;
}

@keyframes row-progress {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

.project-row {
  transition: color 0.18s var(--ease-out-expo);
}

.project-row__title {
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  font-size: clamp(1.35rem, 1.05rem + 1.5vi, 2.35rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.02em;
  transform: translate3d(0, 0, 0);
  transition: transform 0.22s var(--ease-out-expo);
}

.project-row__arrow {
  opacity: 0;
  transform: translate3d(-6px, 6px, 0);
  transition: transform 0.22s var(--ease-out-expo), opacity 0.22s var(--ease-out-expo);
}

.project-row.is-active .project-row__title {
  transform: translate3d(0.45em, 0, 0);
}

.project-row.is-active .project-row__arrow {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}
</style>
