import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Tracks OS reduced-motion preference so JS-driven animations and timers
 * reach their final visual state cleanly without motion sickness triggers.
 */
export function useReducedMotion() {
  const prefersReduced = ref(false)
  let mql: MediaQueryList | null = null

  const update = (e?: MediaQueryListEvent) => {
    prefersReduced.value = e ? e.matches : Boolean(mql?.matches)
  }

  onMounted(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReduced.value = mql.matches
    mql.addEventListener('change', update)
  })

  onUnmounted(() => {
    mql?.removeEventListener('change', update)
  })

  return prefersReduced
}
