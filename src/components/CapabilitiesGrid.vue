<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { animate, spring, stagger } from 'animejs'
import { CAPABILITIES } from '@/data/portfolio'
import { useReducedMotion } from '@/composables/useReducedMotion'
import ExtrudedHeading from './ExtrudedHeading.vue'
import KineticBadge from './KineticBadge.vue'

const sectionRef = ref<HTMLElement | null>(null)
const cardsVisible = ref(false)
const prefersReduced = useReducedMotion()
let observer: IntersectionObserver | null = null

function revealCards() {
  if (cardsVisible.value || !sectionRef.value) return
  cardsVisible.value = true

  const cards = sectionRef.value.querySelectorAll('.cap-card')
  if (prefersReduced.value) {
    cards.forEach((el) => {
      ;(el as HTMLElement).style.opacity = '1'
      ;(el as HTMLElement).style.transform = 'none'
    })
    return
  }

  animate(cards, {
    opacity: [0, 1],
    translateY: [28, 0],
    scale: [0.96, 1],
    delay: stagger(45),
    ease: spring({ stiffness: 260, damping: 24 }),
  })
}

onMounted(() => {
  if (!sectionRef.value) return
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        revealCards()
        observer?.disconnect()
      }
    },
    { threshold: 0.2 },
  )
  observer.observe(sectionRef.value)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <section id="capabilities" ref="sectionRef" aria-labelledby="capabilities-heading" class="relative z-10 py-16 sm:py-24">
    <div class="container-shell">
      <!-- Capabilities Header with Kinetic Canvas Badge -->
      <div class="editorial-grid mb-10 items-center border-t border-hairline pt-10">
        <div class="col-span-2 lg:col-span-3 flex items-center gap-5">
          <div class="hidden sm:block shrink-0">
            <KineticBadge variant="pulse" label="Animasi gelombang keahlian" :size="76" />
          </div>
          <div>
            <p class="m-0 mb-1 type-mono-meta text-xs uppercase text-secondary-aa">
              KOMPETENSI UTAMA
            </p>
            <ExtrudedHeading
              id="capabilities-heading"
              tag="h2"
              :lines="['FOKUS', 'KEAHLIAN']"
              size="subheading"
            />
          </div>
        </div>

        <div class="col-span-2 lg:col-span-1 mt-4 lg:mt-0">
          <p class="m-0 text-sm text-ink/80">
            Empat jalur teknis yang sering saya kerjakan dari proyek kuliah, magang IoT, hingga administrasi proyek.
          </p>
        </div>
      </div>

      <!-- 4 Staggered Inset Inversion Cards -->
      <div class="editorial-grid gap-y-6 pb-8">
        <article
          v-for="cap in CAPABILITIES"
          :key="cap.id"
          class="cap-card col-span-2 sm:col-span-1 border border-hairline bg-canvas/85"
          :class="cap.offsetClass"
        >
          <div class="cap-card__inner flex h-full flex-col justify-between p-5 sm:p-6">
            <div>
              <div class="flex items-center justify-between">
                <span class="type-mono-meta text-xs">{{ cap.index }}</span>
                <span class="cap-card__dot h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
              </div>

              <h3 class="mt-8 mb-3 type-subtitle">
                {{ cap.title }}
              </h3>

              <p class="m-0 text-sm leading-relaxed opacity-85">
                {{ cap.lead }}
              </p>
            </div>

            <div class="mt-8 flex flex-wrap gap-1.5 border-t border-current/15 pt-4">
              <span
                v-for="tag in cap.tags"
                :key="tag"
                class="border border-current/25 px-2 py-0.5 text-[11px] type-mono-meta"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cap-card {
  opacity: 0;
  transform: translate3d(0, 28px, 0) scale(0.96);
  min-height: 280px;
}

.cap-card__inner {
  background-color: transparent;
  color: var(--ink-primary);
  clip-path: inset(0 round 0px);
  transform: scale(1);
  transition: background-color 0.25s var(--ease-out-expo), color 0.25s var(--ease-out-expo),
    clip-path 0.25s var(--ease-out-expo), transform 0.25s var(--ease-out-expo);
}

@media (hover: hover) and (pointer: fine) {
  .cap-card:hover .cap-card__inner {
    background-color: var(--ink-primary);
    color: var(--bg-canvas);
    clip-path: inset(6px round 6px);
    transform: scale(1.015);
  }
}
</style>
