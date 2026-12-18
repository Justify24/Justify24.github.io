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

const MAX_NAME_LEN = 100
const MAX_EMAIL_LEN = 254
const MAX_SCOPE_LEN = 120
const MAX_NOTES_LEN = 2000
const MIN_FILL_MS = 2000
const COOLDOWN_MS = 60_000
const REQUEST_TIMEOUT_MS = 15_000
const COOLDOWN_STORAGE_KEY = 'mf-brief-last-sent'

const name = ref('')
const email = ref('')
const scope = ref('')
const notes = ref('')
const botcheck = ref(false)
const isSubmitting = ref(false)
const errorMsg = ref('')
const nameInputRef = ref<HTMLInputElement | null>(null)
let openedAt = 0

function sanitizeSingleLine(value: string, maxLen: number): string {
  return value
    .replace(/[\r\n\x00-\x1F\x7F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen)
}

function sanitizeMultiline(value: string, maxLen: number): string {
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLen)
}

function getRemainingCooldownSeconds(): number {
  try {
    const raw = localStorage.getItem(COOLDOWN_STORAGE_KEY)
    const lastSent = raw ? Number(raw) : 0
    if (!Number.isFinite(lastSent) || lastSent <= 0) return 0
    const remainingMs = COOLDOWN_MS - (Date.now() - lastSent)
    return remainingMs > 0 ? Math.ceil(remainingMs / 1000) : 0
  } catch {
    return 0
  }
}

function recordSuccessfulSend(): void {
  try {
    localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()))
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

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
      openedAt = Date.now()
      errorMsg.value = ''
      botcheck.value = false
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

  if (botcheck.value) {
    emit('close')
    return
  }

  if (openedAt > 0 && Date.now() - openedAt < MIN_FILL_MS) {
    errorMsg.value = 'Pengiriman terlalu cepat. Mohon periksa kembali data Anda lalu kirim ulang.'
    return
  }

  const remainingSec = getRemainingCooldownSeconds()
  if (remainingSec > 0) {
    errorMsg.value = `Mohon tunggu ${remainingSec} detik sebelum mengirim pesan berikutnya.`
    return
  }

  const trimmedName = sanitizeSingleLine(name.value, MAX_NAME_LEN)
  const trimmedEmail = sanitizeSingleLine(email.value, MAX_EMAIL_LEN)
  const trimmedScope = sanitizeSingleLine(scope.value, MAX_SCOPE_LEN) || 'Pengembangan Web Full-Stack'
  const trimmedNotes = sanitizeMultiline(notes.value, MAX_NOTES_LEN) || '(Tidak ada catatan tambahan)'

  if (trimmedName.length < 2) {
    errorMsg.value = 'Masukkan nama Anda terlebih dahulu (minimal 2 karakter).'
    return
  }
  if (
    trimmedEmail.length > MAX_EMAIL_LEN ||
    !/^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/.test(trimmedEmail)
  ) {
    errorMsg.value = 'Masukkan alamat email yang valid.'
    return
  }

  errorMsg.value = ''
  isSubmitting.value = true

  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const payload: Record<string, string | boolean> = {
      access_key: PROFILE.web3formsAccessKey,
      subject: `[Portofolio] ${trimmedScope} — ${trimmedName}`,
      from_name: `${trimmedName} via Portofolio`,
      name: trimmedName,
      email: trimmedEmail,
      replyto: trimmedEmail,
      topik: trimmedScope,
      message: trimmedNotes,
      botcheck: botcheck.value,
    }
    if (typeof window !== 'undefined') {
      payload.sumber_halaman = window.location.href
    }

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    const data = (await res.json().catch(() => null)) as {
      success?: boolean
      message?: string
      body?: { message?: string }
    } | null
    if (res.status === 429) {
      errorMsg.value =
        'Terlalu banyak percobaan pengiriman. Silakan tunggu beberapa menit lalu coba lagi.'
      return
    }
    if (!res.ok || data?.success !== true) {
      const msg = data?.message || data?.body?.message || ''
      errorMsg.value = msg
        ? `Gagal mengirim pesan (${msg}). Silakan coba lagi atau kirim langsung via Email / WhatsApp.`
        : 'Gagal mengirim pesan secara otomatis. Silakan coba lagi atau kirim langsung via Email / WhatsApp.'
      return
    }

    recordSuccessfulSend()
    name.value = ''
    email.value = ''
    notes.value = ''
    errorMsg.value = ''
    emit('submitted', `Pesan dari ${trimmedName} berhasil dikirim ke ${PROFILE.email}. Terima kasih!`)
    emit('close')
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      errorMsg.value = 'Waktu koneksi habis. Periksa koneksi internet Anda lalu coba lagi.'
    } else {
      errorMsg.value =
        'Gagal mengirim pesan secara otomatis. Silakan coba lagi atau kirim langsung via Email / WhatsApp.'
    }
  } finally {
    window.clearTimeout(timeoutId)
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
              rel="noopener noreferrer"
              class="border border-hairline bg-surface px-3 py-1.5 text-ink no-underline hover:border-ink"
            >
              WHATSAPP: {{ PROFILE.phoneDisplay }} ↗
            </a>
          </div>

          <form class="mt-5 space-y-4" novalidate @submit.prevent="handleSubmit">
            <input
              v-model="botcheck"
              type="checkbox"
              name="botcheck"
              tabindex="-1"
              autocomplete="off"
              class="hidden"
              style="display: none"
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
                  :maxlength="MAX_NAME_LEN"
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
                  :maxlength="MAX_EMAIL_LEN"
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
              <div class="mb-1.5 flex items-center justify-between gap-2">
                <label for="brief-notes" class="block text-xs font-semibold uppercase tracking-wide">
                  Catatan Singkat
                </label>
                <span class="type-mono-meta text-[11px] text-secondary-aa tabular-nums">
                  {{ notes.length }}/{{ MAX_NOTES_LEN }}
                </span>
              </div>
              <textarea
                id="brief-notes"
                v-model="notes"
                name="notes"
                rows="3"
                :maxlength="MAX_NOTES_LEN"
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
                  rel="noopener noreferrer"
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
