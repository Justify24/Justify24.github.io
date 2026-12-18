<script setup lang="ts">
import { ref } from 'vue'
import { PROFILE, type ProjectItem } from '@/data/portfolio'
import BrandLogo from './components/BrandLogo.vue'
import GridBackdrop from './components/GridBackdrop.vue'
import FloatingChrome from './components/FloatingChrome.vue'
import KineticBadge from './components/KineticBadge.vue'
import ExtrudedHeading from './components/ExtrudedHeading.vue'
import OffsetGridButton from './components/OffsetGridButton.vue'
import WorkShowcase from './components/WorkShowcase.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import CapabilitiesGrid from './components/CapabilitiesGrid.vue'
import ProjectModal from './components/ProjectModal.vue'
import BriefModal from './components/BriefModal.vue'
import StudioFooter from './components/StudioFooter.vue'

const activeModalProject = ref<ProjectItem | null>(null)
const briefOpen = ref(false)
const briefInitialScope = ref<string | undefined>(undefined)
const toastMessage = ref('')
const avatarFailed = ref(false)
let toastTimer: number | null = null

function openBrief(scope?: string) {
  activeModalProject.value = null
  briefInitialScope.value = scope
  briefOpen.value = true
}

function showToast(msg: string) {
  toastMessage.value = msg
  if (toastTimer !== null) window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    toastMessage.value = ''
  }, 4500)
}

async function copyEmail() {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(PROFILE.email)
      showToast(`Email ${PROFILE.email} berhasil disalin.`)
      return
    }
  } catch {
    // Fallback below if clipboard permission is blocked
  }
  showToast(`Email kontak: ${PROFILE.email}`)
}
</script>

<template>
  <div class="relative min-h-screen bg-canvas text-ink">
    <!-- Persistent 4-Column Structural Hairline Grid -->
    <GridBackdrop />

    <!-- Top Editorial Bar, Floating Menu Button, Fullscreen Curtain Nav -->
    <FloatingChrome @open-brief="openBrief()" />

    <!-- Accessible Live Toast Host -->
    <div aria-live="polite" class="pointer-events-none fixed bottom-5 right-5 z-50 max-w-sm">
      <Transition name="panel-fade">
        <div
          v-if="toastMessage"
          role="status"
          class="pointer-events-auto border border-ink bg-ink px-4 py-3 text-xs font-medium text-canvas shadow-lg"
        >
          {{ toastMessage }}
        </div>
      </Transition>
    </div>

    <main>
      <!-- Hero Showcase Frame (calibrated to fit cleanly above the fold) -->
      <section class="relative z-10 pt-5 pb-6 sm:pt-7 sm:pb-10">
        <div class="container-shell">
          <div class="glass-box p-5 sm:p-7 lg:p-9">
            <!-- Architectural + Crosshair Corner Registration Ticks -->
            <span aria-hidden="true" class="crosshair-mark -left-[5px] -top-[5px]" />
            <span aria-hidden="true" class="crosshair-mark -right-[5px] -top-[5px]" />
            <span aria-hidden="true" class="crosshair-mark -bottom-[5px] -left-[5px]" />
            <span aria-hidden="true" class="crosshair-mark -bottom-[5px] -right-[5px]" />

            <!-- Top Rail inside Hero Box -->
            <div class="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
              <div class="flex flex-wrap items-center gap-3 type-mono-meta text-xs text-secondary-aa">
                <span class="inline-flex items-center gap-2 font-medium text-ink">
                  <span class="inline-block h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
                  SURABAYA · TERBUKA UNTUK PELUANG
                </span>
                <span aria-hidden="true" class="hidden sm:inline">·</span>
                <span>D3 TI UNS · S1 TI UNESA</span>
              </div>

              <div class="flex items-center gap-4">
                <a
                  :href="PROFILE.githubUrl"
                  target="_blank"
                  rel="noreferrer"
                  class="type-mono-meta text-xs text-ink underline underline-offset-4 hover:text-signal-aa"
                >
                  GITHUB {{ PROFILE.handle.toUpperCase() }} ↗
                </a>
                <div class="hidden sm:block">
                  <KineticBadge variant="emblem" label="Emblem interaktif portofolio" :size="44" />
                </div>
              </div>
            </div>

            <!-- Main 12-Col Hero Grid: Display Headline & CTAs + Identity Card -->
            <div class="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
              <div class="lg:col-span-8">
                <ExtrudedHeading
                  tag="h1"
                  :lines="['MUHAMMAD', 'FARHAN']"
                  size="display"
                  immediate
                />

                <!-- Role Discipline Pills -->
                <ul class="m-0 mt-4 flex flex-wrap gap-2 list-none p-0">
                  <li
                    v-for="chip in PROFILE.roleChips"
                    :key="chip"
                    class="border border-hairline bg-canvas px-3 py-1 type-mono-meta text-xs font-medium text-ink"
                  >
                    {{ chip }}
                  </li>
                </ul>

                <p class="m-0 mt-4 type-opening text-ink/85 max-w-[58ch]">
                  {{ PROFILE.heroLead }}
                </p>

                <!-- Dual Hero Actions Side-by-Side -->
                <div class="mt-6 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
                  <OffsetGridButton
                    label="6 Proyek GitHub"
                    href="#work"
                    variant="light"
                  />
                  <OffsetGridButton
                    label="Unduh CV (PDF)"
                    :href="PROFILE.cvDownloadPath"
                    download
                    variant="dark"
                  />
                </div>
              </div>

              <!-- Framed Personal Identity Card -->
              <aside
                aria-label="Ringkasan identitas Muhammad Farhan"
                class="border border-hairline bg-canvas p-4 sm:p-5 lg:col-span-4"
              >
                <div class="flex items-center gap-4 border-b border-hairline pb-4">
                  <img
                    v-if="!avatarFailed"
                    :src="PROFILE.avatarUrl"
                    alt="Foto profil Muhammad Farhan"
                    width="68"
                    height="68"
                    class="h-17 w-17 shrink-0 border border-ink object-cover"
                    @error="avatarFailed = true"
                  />
                  <div
                    v-else
                    class="flex h-17 w-17 shrink-0 items-center justify-center border border-ink bg-surface"
                  >
                    <BrandLogo compact />
                  </div>

                  <div class="min-w-0">
                    <p class="m-0 font-display text-base font-extrabold tracking-tight text-ink truncate">
                      {{ PROFILE.fullName }}
                    </p>
                    <p class="m-0 mt-0.5 type-mono-meta text-xs text-signal-aa font-medium">
                      {{ PROFILE.handle }}
                    </p>
                    <p class="m-0 mt-1 text-xs text-secondary-aa">
                      Kedurus, Surabaya
                    </p>
                  </div>
                </div>

                <dl class="m-0 grid grid-cols-3 gap-2 border-b border-hairline py-3.5">
                  <div>
                    <dt class="type-mono-meta text-[11px] uppercase text-secondary-aa">IPK</dt>
                    <dd class="m-0 mt-0.5 font-display text-base font-extrabold text-ink tabular-nums">
                      3.82
                    </dd>
                  </div>
                  <div>
                    <dt class="type-mono-meta text-[11px] uppercase text-secondary-aa">TOEIC</dt>
                    <dd class="m-0 mt-0.5 font-display text-base font-extrabold text-ink tabular-nums">
                      595
                    </dd>
                  </div>
                  <div>
                    <dt class="type-mono-meta text-[11px] uppercase text-secondary-aa">REPO</dt>
                    <dd class="m-0 mt-0.5 font-display text-base font-extrabold text-ink tabular-nums">
                      {{ PROFILE.publicReposCount }}
                    </dd>
                  </div>
                </dl>

                <div class="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    class="border border-ink bg-ink px-3.5 py-2 text-xs font-semibold text-canvas transition-transform duration-150 hover:bg-ink/90 active:scale-97"
                    @click="copyEmail"
                  >
                    Salin Email
                  </button>
                  <a
                    :href="PROFILE.whatsappUrl"
                    target="_blank"
                    rel="noreferrer"
                    class="type-mono-meta text-xs text-ink underline underline-offset-4 hover:text-signal-aa"
                  >
                    WHATSAPP ↗
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <!-- Interactive Filter Strip & Split Pinned GitHub Projects Showcase -->
      <WorkShowcase @select-project="activeModalProject = $event" />

      <!-- Curriculum Vitae: Pengalaman Kerja, Pendidikan, Organisasi & Keahlian -->
      <ExperienceSection />

      <!-- 4-Column Staggered Capabilities Grid -->
      <CapabilitiesGrid />
    </main>

    <!-- Footer with Kinetic Tiles & Architectural Wordmark -->
    <StudioFooter @open-brief="openBrief()" @copy-email="copyEmail" />

    <!-- Case Study Detail Modal -->
    <ProjectModal
      :project="activeModalProject"
      @close="activeModalProject = null"
      @select="activeModalProject = $event"
      @open-brief="openBrief"
    />

    <!-- Project Brief / Contact Modal -->
    <BriefModal
      :open="briefOpen"
      :initial-scope="briefInitialScope"
      @close="briefOpen = false"
      @submitted="showToast"
    />
  </div>
</template>
