import { computed, ref } from 'vue'

export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'mf-theme'
const theme = ref<ThemeMode>('light')
let initialized = false

export const isDark = computed(() => theme.value === 'dark')

function applyTheme(next: ThemeMode) {
  theme.value = next
  if (typeof document === 'undefined') return
  const dark = next === 'dark'
  document.documentElement.classList.toggle('dark', dark)
  document.documentElement.dataset.theme = next
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', dark ? '#111110' : '#f6f5f2')
  }
}

export function initTheme() {
  if (initialized || typeof window === 'undefined') return
  initialized = true

  let initial: ThemeMode = 'light'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') {
      initial = saved
    } else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      initial = 'dark'
    }
  } catch {
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      initial = 'dark'
    }
  }

  applyTheme(initial)

  const media = window.matchMedia?.('(prefers-color-scheme: dark)')
  media?.addEventListener?.('change', (e) => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'light' || saved === 'dark') return
    } catch {
      // ignore storage errors
    }
    applyTheme(e.matches ? 'dark' : 'light')
  })
}

export function toggleTheme() {
  const next: ThemeMode = theme.value === 'dark' ? 'light' : 'dark'
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // ignore storage errors
  }
  applyTheme(next)
}

if (typeof window !== 'undefined') {
  initTheme()
}

export function useTheme() {
  initTheme()
  return {
    theme,
    isDark,
    toggleTheme,
  }
}
