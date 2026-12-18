<script setup lang="ts">
import { ref } from 'vue'
import { FOOTER_HEADLINES, PROFILE } from '@/data/portfolio'
import KineticBadge from './KineticBadge.vue'
import OffsetGridButton from './OffsetGridButton.vue'

const emit = defineEmits<{
  openBrief: []
  copyEmail: []
}>()

const headline = ref(
  FOOTER_HEADLINES[Math.floor(Math.random() * FOOTER_HEADLINES.length)] ?? FOOTER_HEADLINES[0],
)
</script>

<template>
  <footer id="contact" class="relative z-10 border-t border-hairline pt-12 pb-8 sm:pt-16">
    <div class="container-shell">
      <!-- Row of 3 Kinetic Canvas Tiles + Spark Emblem -->
      <div class="editorial-grid mb-10 sm:mb-14 gap-y-4">
        <div class="col-span-1 flex items-center justify-center border border-hairline bg-canvas p-4 sm:p-6">
          <KineticBadge variant="pulse" label="Tile animasi equalizer" :size="96" />
        </div>
        <div class="col-span-1 flex items-center justify-center border border-hairline bg-canvas p-4 sm:p-6">
          <KineticBadge variant="orbit" label="Tile animasi orbit" :size="96" />
        </div>
        <div class="col-span-1 flex items-center justify-center border border-hairline bg-canvas p-4 sm:p-6">
          <KineticBadge variant="compass" label="Tile animasi kompas" :size="96" />
        </div>
        <div class="col-span-1 flex items-center justify-center border border-hairline bg-ink p-4 text-canvas sm:p-6">
          <svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44" fill="none">
            <path
              d="M22 4L25.6 18.4L40 22L25.6 25.6L22 40L18.4 25.6L4 22L18.4 18.4L22 4Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>

      <!-- Footer Columns: Index + Contact + Randomized CTA Headline -->
      <div class="editorial-grid gap-y-10 pb-14">
        <div class="col-span-2 sm:col-span-1">
          <h3 class="m-0 mb-3 type-mono-meta text-xs uppercase text-secondary-aa">NAVIGASI</h3>
          <ul class="m-0 list-none space-y-2 p-0 text-sm font-medium">
            <li><a href="#top" class="text-ink no-underline hover:underline">Ringkasan</a></li>
            <li><a href="#work" class="text-ink no-underline hover:underline">Proyek GitHub</a></li>
            <li><a href="#experience" class="text-ink no-underline hover:underline">Pengalaman &amp; CV</a></li>
            <li><a href="#capabilities" class="text-ink no-underline hover:underline">Fokus Keahlian</a></li>
          </ul>
        </div>

        <div class="col-span-2 sm:col-span-1">
          <h3 class="m-0 mb-3 type-mono-meta text-xs uppercase text-secondary-aa">TAUTAN</h3>
          <ul class="m-0 list-none space-y-2 p-0 text-sm font-medium">
            <li>
              <a :href="PROFILE.githubUrl" target="_blank" rel="noreferrer" class="text-ink no-underline hover:underline">
                GitHub (@Justify24)
              </a>
            </li>
            <li>
              <a :href="`mailto:${PROFILE.email}`" class="text-ink no-underline hover:underline">
                Email
              </a>
              <span aria-hidden="true" class="mx-1.5 text-secondary-aa">/</span>
              <button
                type="button"
                class="border-0 bg-transparent p-0 text-xs font-medium text-signal-aa underline underline-offset-4 hover:text-ink"
                @click="emit('copyEmail')"
              >
                Salin
              </button>
            </li>
            <li>
              <a :href="PROFILE.whatsappUrl" target="_blank" rel="noreferrer" class="text-ink no-underline hover:underline">
                WhatsApp ({{ PROFILE.phoneDisplay }})
              </a>
            </li>
            <li>
              <a :href="PROFILE.cvDownloadPath" download class="text-ink no-underline hover:underline">
                Unduh CV (PDF)
              </a>
            </li>
          </ul>
        </div>

        <div class="col-span-2">
          <p class="m-0 mb-2 type-mono-meta text-xs font-medium uppercase text-signal-aa">
            {{ PROFILE.locationShort.toUpperCase() }} · {{ PROFILE.email.toUpperCase() }}
          </p>
          <h2 class="m-0 mb-6 type-subheading text-ink">
            {{ headline }}
          </h2>
          <OffsetGridButton
            label="Kirim Pesan"
            variant="dark"
            size="lg"
            @click="emit('openBrief')"
          />
        </div>
      </div>

      <!-- Legal Row + Full-Width Architectural Wordmark -->
      <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-hairline pt-6 text-xs text-secondary-aa type-mono-meta">
        <span>© 2026 {{ PROFILE.fullName.toUpperCase() }} · {{ PROFILE.handle.toUpperCase() }}</span>
        <span>D3 TI UNS · S1 TI UNESA</span>
      </div>

      <div class="mt-8 overflow-hidden pt-2" aria-hidden="true">
        <p class="m-0 font-display text-[clamp(3.2rem,14vw,12rem)] font-extrabold leading-[0.82] tracking-[-0.04em] text-ink select-none">
          FARHAN
        </p>
      </div>
    </div>
  </footer>
</template>
