<script setup lang="ts">
import { ref } from 'vue'
import {
  CERTIFICATIONS,
  CV_STATS,
  EDUCATIONS,
  EXPERIENCES,
  ORGANIZATIONS,
  PROFILE,
  SKILLS_GROUPS,
} from '@/data/portfolio'
import ExtrudedHeading from './ExtrudedHeading.vue'
import KineticBadge from './KineticBadge.vue'
import OffsetGridButton from './OffsetGridButton.vue'

type CvTabId = 'work' | 'education' | 'org' | 'skills'

const activeTab = ref<CvTabId>('work')

const tabs: { id: CvTabId; label: string; count: string }[] = [
  { id: 'work', label: 'Pengalaman Kerja & Asdos', count: String(EXPERIENCES.length).padStart(2, '0') },
  { id: 'education', label: 'Pendidikan', count: String(EDUCATIONS.length).padStart(2, '0') },
  { id: 'org', label: 'Organisasi & Panitia', count: String(ORGANIZATIONS.length).padStart(2, '0') },
  { id: 'skills', label: 'Kemampuan & Sertifikasi', count: String(SKILLS_GROUPS.length + CERTIFICATIONS.length).padStart(2, '0') },
]
</script>

<template>
  <section id="experience" aria-labelledby="experience-heading" class="relative z-10 py-14 sm:py-20">
    <div class="container-shell">
      <!-- Header Row -->
      <div class="editorial-grid mb-8 items-center gap-y-6 border-t border-hairline pt-10">
        <div class="col-span-2 lg:col-span-3 flex items-center gap-5">
          <div class="hidden sm:block shrink-0">
            <KineticBadge variant="orbit" label="Interaktif badge kurikulum vitae" :size="76" />
          </div>
          <div>
            <p class="m-0 mb-1 type-mono-meta text-xs uppercase text-secondary-aa">
              CURRICULUM VITAE · {{ PROFILE.fullName.toUpperCase() }}
            </p>
            <ExtrudedHeading
              id="experience-heading"
              tag="h2"
              :lines="['PENGALAMAN', '& CV']"
              size="subheading"
            />
          </div>
        </div>

        <div class="col-span-2 lg:col-span-1">
          <OffsetGridButton
            label="Unduh CV (PDF)"
            :href="PROFILE.cvDownloadPath"
            download
            variant="light"
          />
        </div>
      </div>

      <!-- Full CV Summary Block -->
      <div class="mb-8 border-t border-hairline pt-6">
        <p class="m-0 mb-2 type-mono-meta text-xs uppercase text-secondary-aa">
          RINGKASAN PROFIL
        </p>
        <p class="m-0 text-sm leading-relaxed text-ink/85 sm:text-base max-w-[74ch]">
          {{ PROFILE.summary }}
        </p>
      </div>

      <!-- Compact Highlight Stats Across the 4 Columns -->
      <dl class="editorial-grid mb-10 border-y border-hairline bg-canvas/85">
        <div
          v-for="stat in CV_STATS"
          :key="stat.label"
          class="col-span-1 border-b border-r border-hairline even:border-r-0 lg:even:border-r lg:last:border-r-0 p-4 sm:p-5 lg:border-b-0"
        >
          <dt class="type-mono-meta text-xs uppercase text-secondary-aa">{{ stat.label }}</dt>
          <dd class="m-0 mt-1 font-display text-2xl font-extrabold text-ink tabular-nums sm:text-3xl">
            {{ stat.value }}
          </dd>
        </div>
      </dl>

      <!-- Accessible Tabs for Full CV Details -->
      <div
        role="tablist"
        aria-label="Kategori Curriculum Vitae"
        class="mb-8 flex flex-wrap gap-2"
      >
        <button
          v-for="tab in tabs"
          :key="tab.id"
          :id="`tab-${tab.id}`"
          type="button"
          role="tab"
          :aria-selected="activeTab === tab.id"
          :aria-controls="`panel-${tab.id}`"
          class="inline-flex items-center gap-2 border px-3 py-2 text-xs font-medium transition-colors duration-150 active:scale-97 sm:px-4 sm:py-2 sm:text-sm"
          :class="
            activeTab === tab.id
              ? 'border-ink bg-ink text-canvas'
              : 'border-hairline bg-canvas text-ink hover:border-ink'
          "
          @click="activeTab = tab.id"
        >
          <span>{{ tab.label }}</span>
          <span
            class="type-mono-meta text-xs"
            :class="activeTab === tab.id ? 'text-canvas/85' : 'text-secondary-aa'"
          >
            {{ tab.count }}
          </span>
        </button>
      </div>

      <Transition name="panel-fade" mode="out-in">
        <!-- 1. Work & Teaching Assistant Experience -->
        <div
          v-if="activeTab === 'work'"
          id="panel-work"
          role="tabpanel"
          aria-labelledby="tab-work"
          class="space-y-4"
        >
          <article
            v-for="exp in EXPERIENCES"
            :key="exp.id"
            class="glass-box p-5 sm:p-7"
          >
            <div class="editorial-grid gap-y-4">
              <div class="col-span-2 lg:col-span-1 lg:pr-4">
                <p class="m-0 type-mono-meta text-xs text-signal-aa font-medium">
                  {{ exp.period }}
                </p>
                <p class="m-0 mt-1 text-sm font-semibold text-ink">
                  {{ exp.organization }}
                </p>
                <p class="m-0 mt-0.5 text-xs text-secondary-aa">
                  {{ exp.location }}
                </p>
                <span
                  v-if="exp.highlight"
                  class="mt-3 inline-block border border-hairline bg-surface px-2.5 py-1 type-mono-meta text-[11px] text-ink"
                >
                  {{ exp.highlight }}
                </span>
              </div>

              <div class="col-span-2 lg:col-span-3 lg:pl-4">
                <h3 class="m-0 mb-3 type-subtitle text-ink">
                  {{ exp.role }}
                </h3>
                <ul class="m-0 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink/85">
                  <li v-for="bullet in exp.bullets" :key="bullet">{{ bullet }}</li>
                </ul>
              </div>
            </div>
          </article>
        </div>

        <!-- 2. Education -->
        <div
          v-else-if="activeTab === 'education'"
          id="panel-education"
          role="tabpanel"
          aria-labelledby="tab-education"
          class="editorial-grid gap-4"
        >
          <article
            v-for="edu in EDUCATIONS"
            :key="edu.id"
            class="glass-box col-span-2 lg:col-span-4 p-5 sm:p-7"
          >
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p class="m-0 type-mono-meta text-xs text-signal-aa font-medium">
                  {{ edu.period }} · {{ edu.location }}
                </p>
                <h3 class="mt-1 mb-1 type-subtitle text-ink">
                  {{ edu.institution }}
                </h3>
                <p class="m-0 text-base font-medium text-ink/85">
                  {{ edu.degree }}
                </p>
              </div>
              <span class="border border-ink bg-ink px-3 py-1.5 type-mono-meta text-xs font-medium text-canvas">
                {{ edu.score }}
              </span>
            </div>
            <ul class="m-0 mt-4 list-disc space-y-1.5 pl-5 text-sm text-ink/80">
              <li v-for="note in edu.notes" :key="note">{{ note }}</li>
            </ul>
          </article>
        </div>

        <!-- 3. Organizations & Committees -->
        <div
          v-else-if="activeTab === 'org'"
          id="panel-org"
          role="tabpanel"
          aria-labelledby="tab-org"
          class="editorial-grid gap-4"
        >
          <article
            v-for="org in ORGANIZATIONS"
            :key="org.id"
            class="glass-box col-span-2 p-5 sm:p-6"
          >
            <p class="m-0 type-mono-meta text-xs text-signal-aa font-medium">
              {{ org.period }} · {{ org.location }}
            </p>
            <h3 class="mt-2 mb-1 type-subtitle text-ink">
              {{ org.name }}
            </h3>
            <p class="m-0 mb-3 text-sm font-semibold text-secondary-aa">
              {{ org.role }}
            </p>
            <ul class="m-0 list-disc space-y-1.5 pl-5 text-sm text-ink/85">
              <li v-for="b in org.bullets" :key="b">{{ b }}</li>
            </ul>
          </article>
        </div>

        <!-- 4. Skills & TOEIC -->
        <div
          v-else
          id="panel-skills"
          role="tabpanel"
          aria-labelledby="tab-skills"
          class="editorial-grid gap-4"
        >
          <article
            v-for="group in SKILLS_GROUPS"
            :key="group.id"
            class="glass-box col-span-2 p-5 sm:p-6"
          >
            <h3 class="m-0 mb-4 type-subtitle text-ink">
              {{ group.title }}
            </h3>
            <ul class="m-0 flex flex-wrap gap-2 list-none p-0">
              <li
                v-for="item in group.items"
                :key="item"
                class="border border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink"
              >
                {{ item }}
              </li>
            </ul>
          </article>

          <article
            v-for="cert in CERTIFICATIONS"
            :key="cert.id"
            class="glass-box col-span-2 lg:col-span-4 p-5 sm:p-6"
          >
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div class="min-w-0 flex-1">
                <p class="m-0 type-mono-meta text-xs uppercase text-secondary-aa">
                  {{ cert.category }}
                </p>
                <h3 class="mt-1 mb-1 type-subtitle text-ink">
                  {{ cert.title }}
                </h3>
                <p class="m-0 text-sm text-ink/85">
                  {{ cert.issuer }} · {{ cert.period }}
                </p>
                <p
                  v-if="cert.credentialId"
                  class="m-0 mt-1.5 type-mono-meta text-[11px] text-secondary-aa"
                >
                  {{ cert.credentialId }}
                </p>
              </div>
              <div class="flex shrink-0 flex-wrap items-center gap-2 sm:gap-3">
                <span class="border border-ink bg-ink px-4 py-2 font-display text-base font-extrabold text-canvas tabular-nums sm:text-lg">
                  {{ cert.badgePrimary }}
                </span>
                <span class="border border-hairline bg-surface px-3 py-2 type-mono-meta text-xs font-medium text-ink">
                  {{ cert.badgeSecondary }}
                </span>
              </div>
            </div>

            <div
              v-if="cert.details?.length || cert.pdfPath"
              class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4"
            >
              <ul v-if="cert.details?.length" class="m-0 flex flex-wrap gap-1.5 list-none p-0">
                <li
                  v-for="item in cert.details"
                  :key="item"
                  class="border border-hairline bg-canvas px-2.5 py-1 text-xs text-ink"
                >
                  {{ item }}
                </li>
              </ul>

              <a
                v-if="cert.pdfPath"
                :href="cert.pdfPath"
                target="_blank"
                rel="noreferrer"
                class="type-mono-meta text-xs font-medium text-signal-aa underline underline-offset-4 hover:text-ink"
              >
                {{ cert.proofLabel ?? 'Lihat Sertifikat Asli (PDF) ↗' }}
              </a>
            </div>
          </article>
        </div>
      </Transition>
    </div>
  </section>
</template>
