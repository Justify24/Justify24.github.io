<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { PROFILE } from '@/data/portfolio'
import OffsetGridButton from './OffsetGridButton.vue'

const props = defineProps<{
  open: boolean
  initialScope?: string
}>()

const emit = defineEmits<{
  close: []
  submitted: [summary: string]
}>()

const name = ref('')
const email = ref('')
const scope = ref('')
const notes = ref('')
const honey = ref('')
const isSubmitting = ref(false)
const errorMsg = ref('')
const nameInputRef = ref<HTMLInputElement | null>(null)

const whatsappPrefillUrl = computed(() => {
  const parts = [
    `Halo ${PROFILE.fullName}, saya ${name.value.trim() || 'pengunjung website'}.`,
    `Topik: ${scope.value || 'Pengembangan Web Full-Stack'}.`,
  ]
  if (notes.value.trim()) {
    parts.push(`Catatan: ${notes.value.trim()}`)
  }
  return `${PROFILE.whatsappUrl}?text=${encodeURIComponent(parts.join('\n'))}`
})

watch(
  () => props.open,
  (isOpen) => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    if (isOpen) {
      errorMsg.value = ''
      honey.value = ''
      isSubmitting.value = false
      scope.value = props.initialScope || 'Pengembangan Web Full-Stack'
      requestAnimationFrame(() => nameInputRef.value?.focus())
    }
  },
)

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.open) emit('close')
}

async function handleSubmit() {
  if (isSubmitting.value) return

  if (honey.value.trim()) {
    emit('close')
    return
  }

  const trimmedName = name.value.trim()
  const trimmedEmail = email.value.trim()
  const trimmedNotes = notes.value.trim() || '(Tidak ada catatan tambahan)'

  if (!trimmedName) {
    errorMsg.value = 'Masukkan nama Anda terlebih dahulu.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errorMsg.value = 'Masukkan alamat email yang valid.'
    return
  }

  errorMsg.value = ''
  isSubmitting.value = true

  try {
    const formData = new FormData()
    formData.append('name', trimmedName)
    formData.append('email', trimmedEmail)
    formData.append('_replyto', trimmedEmail)
    formData.append('_subject', `[Portofolio] ${scope.value} — ${trimmedName}`)
    formData.append('topik', scope.value)
    formData.append('pesan', trimmedNotes)
    formData.append('_template', 'table')
    formData.append('_captcha', 'false')
    formData.append('_honey', '')
    if (typeof window !== 'undefined') {
      formData.append('_url', window.location.href)
    }

    const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
    })

    const data = (await res.json().catch(() => null)) as {
      success?: boolean | string
      message?: string
    } | null
    if (!res.ok || data?.success === false || data?.success === 'false') {
      const msg = data?.message ?? ''
      if (/activat/i.test(msg)) {
        errorMsg.value = `Email aktivasi FormSubmit sudah dikirim ke ${PROFILE.email}. Silakan cek inbox/Spam lalu klik "Activate Form", setelah itu coba kirim lagi.`
      } else if (msg) {
        errorMsg.value = `Gagal mengirim pesan (${msg}). Silakan coba lagi atau kirim langsung via Email / WhatsApp.`
      } else {
        errorMsg.value =
          'Gagal mengirim pesan secara otomatis. Silakan coba lagi atau kirim langsung via Email / WhatsApp.'
      }
      return
    }

    name.value = ''
    email.value = ''
    notes.value = ''
    errorMsg.value = ''
    emit('submitted', `Pesan dari ${trimmedName} berhasil dikirim ke ${PROFILE.email}. Terima kasih!`)
    emit('close')
  } catch {
    errorMsg.value =
      'Gagal mengirim pesan secara otomatis. Silakan coba lagi atau kirim langsung via Email / WhatsApp.'
  } finally {
    isSubmitting.value = false
  }
}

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
        v-if="open"
        role="dialog"
        aria-modal="true"
        aria-labelledby="brief-modal-title"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 sm:p-6"
        @click.self="emit('close')"
      >
        <div class="brief-panel w-full max-w-xl border border-ink bg-canvas p-6 text-ink sm:p-8">
          <div class="flex items-start justify-between gap-4 border-b border-hairline pb-4">
            <div>
              <p class="m-0 type-mono-meta text-xs uppercase text-secondary-aa">
                KONTAK LANGSUNG · {{ PROFILE.phoneDisplay }}
              </p>
              <h2 id="brief-modal-title" class="mt-1 mb-0 type-subtitle">
                Hubungi {{ PROFILE.fullName }}
              </h2>
            </div>

            <button
              type="button"
              aria-label="Tutup formulir kontak"
              class="flex h-10 w-10 items-center justify-center border border-ink bg-ink text-canvas transition-transform duration-150 active:scale-97"
              @click="emit('close')"
            >
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" />
              </svg>
            </button>
          </div>

          <!-- Quick Direct Channels -->
          <div class="mt-4 flex flex-wrap gap-3 text-xs type-mono-meta">
            <a
              :href="`mailto:${PROFILE.email}`"
              class="border border-hairline bg-surface px-3 py-1.5 text-ink no-underline hover:border-ink"
            >
              EMAIL: {{ PROFILE.email }}
            </a>
            <a
              :href="PROFILE.whatsappUrl"
              target="_blank"
              rel="noreferrer"
              class="border border-hairline bg-surface px-3 py-1.5 text-ink no-underline hover:border-ink"
            >
              WHATSAPP: {{ PROFILE.phoneDisplay }} ↗
            </a>
          </div>

          <form class="mt-5 space-y-4" novalidate @submit.prevent="handleSubmit">
            <input
              v-model="honey"
              type="text"
              name="_honey"
              tabindex="-1"
              autocomplete="off"
              class="hidden"
              aria-hidden="true"
            />
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label for="brief-name" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide">
                  Nama Anda
                </label>
                <input
                  id="brief-name"
                  ref="nameInputRef"
                  v-model="name"
                  name="name"
                  type="text"
                  autocomplete="name"
                  placeholder="Nama lengkap…"
                  class="w-full border border-hairline bg-[var(--surface-input)] px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/45"
                />
              </div>

              <div>
                <label for="brief-email" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide">
                  Alamat Email
                </label>
                <input
                  id="brief-email"
                  v-model="email"
                  name="email"
                  type="email"
                  autocomplete="email"
                  spellcheck="false"
                  placeholder="email@perusahaan.com…"
                  class="w-full border border-hairline bg-[var(--surface-input)] px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/45"
                />
              </div>
            </div>

            <div>
              <label for="brief-scope" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide">
                Topik Diskusi
              </label>
              <select
                id="brief-scope"
                v-model="scope"
                name="scope"
                class="w-full border border-hairline bg-[var(--surface-input)] px-3.5 py-2.5 text-sm text-ink"
              >
                <option value="Pengembangan Web Full-Stack">Pengembangan Web Full-Stack</option>
                <option value="Integrasi IoT & Dashboard">Integrasi IoT &amp; Dashboard</option>
                <option value="WordPress / Company Profile">WordPress / Company Profile</option>
                <option value="Kolaborasi / Rekrutmen">Kolaborasi / Rekrutmen</option>
                <option
                  v-if="
                    initialScope &&
                    ![
                      'Pengembangan Web Full-Stack',
                      'Integrasi IoT & Dashboard',
                      'WordPress / Company Profile',
                      'Kolaborasi / Rekrutmen',
                    ].includes(initialScope)
                  "
                  :value="initialScope"
                >
                  {{ initialScope }}
                </option>
              </select>
            </div>

            <div>
              <label for="brief-notes" class="mb-1.5 block text-xs font-semibold uppercase tracking-wide">
                Catatan Singkat
              </label>
              <textarea
                id="brief-notes"
                v-model="notes"
                name="notes"
                rows="3"
                placeholder="Ceritakan posisi, proyek, atau jadwal diskusi…"
                class="w-full resize-y border border-hairline bg-[var(--surface-input)] px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/45"
              />
            </div>

            <p v-if="errorMsg" role="alert" class="m-0 text-xs font-medium text-signal-aa">
              {{ errorMsg }}
            </p>

            <div class="space-y-3 pt-2">
              <div :class="{ 'pointer-events-none opacity-60': isSubmitting }">
                <OffsetGridButton
                  :label="isSubmitting ? 'Mengirim Pesan…' : 'Kirim Pesan'"
                  variant="dark"
                  @click="handleSubmit"
                />
              </div>
              <div class="text-right">
                <a
                  :href="whatsappPrefillUrl"
                  target="_blank"
                  rel="noreferrer"
                  class="type-mono-meta text-xs text-secondary-aa underline underline-offset-4 hover:text-signal-aa"
                >
                  Atau kirim langsung via WhatsApp ↗
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.brief-panel {
  max-height: 90vh;
  overflow-y: auto;
  overscroll-behavior: contain;
}
</style>
