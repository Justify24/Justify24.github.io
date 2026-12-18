<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { PROFILE } from '@/data/portfolio'
import BrandLogo from './BrandLogo.vue'
import OffsetGridButton from './OffsetGridButton.vue'

const emit = defineEmits<{
  openBrief: []
}>()

const menuOpen = ref(false)
const menuBtnRef = ref<HTMLButtonElement | null>(null)
const closeBtnRef = ref<HTMLButtonElement | null>(null)

const navItems = [
  { id: 'work', label: 'Proyek GitHub', count: '06' },
  { id: 'experience', label: 'Pengalaman & CV', count: '04' },
  { id: 'capabilities', label: 'Fokus Keahlian', count: '04' },
  { id: 'contact', label: 'Kontak', count: '01' },
]

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
  menuBtnRef.value?.focus()
}

function jumpTo(id: string) {
  menuOpen.value = false
  const target = document.getElementById(id)
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && menuOpen.value) {
    closeMenu()
  }
}

watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) {
    requestAnimationFrame(() => closeBtnRef.value?.focus())
  }
})

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  document.body.style.overflow = ''
})
</script>

<template>
  <!-- Sticky Editorial Header Aligned to the 4-Column Structural Grid -->
  <header
    id="top"
    class="sticky top-0 z-30 border-b border-hairline bg-canvas/92 backdrop-blur-md py-3 sm:py-3.5"
  >
    <div class="container-shell">
      <div class="editorial-grid items-center gap-x-2 lg:gap-x-0">
        <!-- Menu Trigger + Brand Lockup (Col 1 on both mobile & desktop) -->
        <div class="col-span-1 flex items-center gap-2 sm:gap-3">
          <button
            ref="menuBtnRef"
            type="button"
            :aria-expanded="menuOpen"
            aria-controls="fullscreen-menu"
            aria-label="Buka menu navigasi"
            class="flex h-9 w-9 shrink-0 items-center justify-center border border-ink bg-ink text-canvas transition-transform duration-150 active:scale-97 sm:h-10 sm:w-10"
            @click="toggleMenu"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 22 22" fill="none">
              <line x1="3" y1="7" x2="19" y2="7" stroke="currentColor" stroke-width="1.8" />
              <line x1="3" y1="15" x2="19" y2="15" stroke="currentColor" stroke-width="1.8" />
            </svg>
          </button>

          <a
            href="#top"
            class="inline-flex min-w-0 items-center text-ink no-underline"
            aria-label="Muhammad Farhan Beranda"
          >
            <BrandLogo />
          </a>
        </div>

        <!-- Inline Quick Nav (Desktop Col 2-3) -->
        <nav
          aria-label="Navigasi cepat"
          class="hidden lg:flex lg:col-span-2 items-center justify-center gap-7 text-sm font-medium"
        >
          <a href="#work" class="text-ink no-underline transition-colors duration-150 hover:text-signal-aa">
            Proyek
          </a>
          <a href="#experience" class="text-ink no-underline transition-colors duration-150 hover:text-signal-aa">
            Pengalaman &amp; CV
          </a>
          <a href="#capabilities" class="text-ink no-underline transition-colors duration-150 hover:text-signal-aa">
            Keahlian
          </a>
        </nav>

        <!-- Right CTA Column (Desktop Col 4 / Mobile Col 2) -->
        <div class="col-span-1 flex justify-end">
          <OffsetGridButton
            label="Hubungi Saya"
            variant="light"
            @click="emit('openBrief')"
          />
        </div>
      </div>
    </div>
  </header>

  <!-- Fullscreen Curtain Overlay Menu (clip-path GPU reveal) -->
  <div
    id="fullscreen-menu"
    role="dialog"
    aria-modal="true"
    aria-label="Navigasi situs"
    class="curtain-menu fixed inset-0 z-50 flex flex-col justify-between bg-ink text-canvas p-6 sm:p-10"
    :class="{ 'is-open': menuOpen }"
    :inert="!menuOpen"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <span class="type-mono-meta text-xs text-canvas/75">
          {{ PROFILE.fullName.toUpperCase() }} — {{ PROFILE.handle.toUpperCase() }}
        </span>
      </div>
      <button
        ref="closeBtnRef"
        type="button"
        aria-label="Tutup menu navigasi"
        class="flex h-12 w-12 items-center justify-center border border-canvas/30 bg-transparent text-canvas transition-transform duration-150 active:scale-97 hover:border-canvas"
        @click="closeMenu"
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" stroke-width="1.8" />
        </svg>
      </button>
    </div>

    <nav aria-label="Bagian utama" class="my-auto">
      <ul class="m-0 list-none border-t border-canvas/20 p-0">
        <li
          v-for="item in navItems"
          :key="item.id"
          class="border-b border-canvas/20"
        >
          <button
            type="button"
            class="curtain-link group relative flex w-full items-baseline justify-between border-0 bg-transparent px-2 py-4 text-left text-canvas sm:py-6"
            @click="jumpTo(item.id)"
          >
            <span class="curtain-link__bg" aria-hidden="true" />
            <span class="relative z-10 font-display text-2xl font-extrabold uppercase tracking-tight transition-transform duration-200 group-hover:translate-x-3 group-hover:text-ink sm:text-5xl">
              {{ item.label }}
            </span>
            <span class="relative z-10 type-mono-meta text-xs text-canvas/70 transition-colors duration-200 group-hover:text-ink">
              /{{ item.count }}
            </span>
          </button>
        </li>
      </ul>
    </nav>

    <div class="flex flex-col justify-between gap-4 border-t border-canvas/20 pt-6 sm:flex-row sm:items-center">
      <p class="m-0 text-sm text-canvas/80">
        {{ PROFILE.address }}
      </p>
      <div class="flex flex-wrap items-center gap-5 type-mono-meta text-xs">
        <button
          type="button"
          class="border-0 bg-transparent p-0 text-[#ff7854] underline underline-offset-4"
          @click="
            () => {
              closeMenu()
              emit('openBrief')
            }
          "
        >
          KIRIM PESAN
        </button>
        <a
          :href="`mailto:${PROFILE.email}`"
          class="text-canvas/85 no-underline hover:text-canvas"
        >
          {{ PROFILE.email.toUpperCase() }}
        </a>
        <a
          :href="PROFILE.githubUrl"
          target="_blank"
          rel="noreferrer"
          class="text-canvas/85 no-underline hover:text-canvas"
        >
          GITHUB.COM/JUSTIFY24
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.curtain-menu {
  clip-path: inset(0 100% 0 0);
  pointer-events: none;
  visibility: hidden;
  transition: clip-path 0.35s var(--ease-out-expo), visibility 0s linear 0.35s;
}

.curtain-menu.is-open {
  clip-path: inset(0 0 0 0);
  pointer-events: auto;
  visibility: visible;
  transition: clip-path 0.35s var(--ease-out-expo), visibility 0s linear 0s;
}

.curtain-link__bg {
  position: absolute;
  inset: 0;
  background-color: var(--bg-canvas);
  transform: scaleY(0);
  transform-origin: bottom center;
  transition: transform 0.22s var(--ease-out-expo);
}

.curtain-link:hover .curtain-link__bg,
.curtain-link:focus-visible .curtain-link__bg {
  transform: scaleY(1);
}
</style>
