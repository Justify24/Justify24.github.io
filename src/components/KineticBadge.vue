<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { useTheme } from '@/composables/useTheme'

const props = withDefaults(
  defineProps<{
    variant: 'emblem' | 'pulse' | 'orbit' | 'compass'
    label: string
    size?: number
  }>(),
  {
    size: 86,
  },
)

const canvasRef = ref<HTMLCanvasElement | null>(null)
const prefersReduced = useReducedMotion()
const { isDark } = useTheme()

let rafId = 0
let observer: IntersectionObserver | null = null
let isVisible = false
let pointer = { x: 0.5, y: 0.5, active: false }
let burst = 0
let phase = 0

function drawFrame(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.clearRect(0, 0, w, h)
  const cx = w / 2
  const cy = h / 2
  const minSide = Math.min(w, h)

  const px = (pointer.x - 0.5) * 10
  const py = (pointer.y - 0.5) * 10

  const dark = isDark.value
  const ink = dark ? '#f3f1ec' : '#111110'
  const canvas = dark ? '#111110' : '#f6f5f2'
  const surface = dark ? '#1b1b19' : '#eae8e2'
  const signal = dark ? '#e35d39' : '#d94f2b'
  const line = dark ? '#47453e' : '#d6d4cd'
  const darkTile = dark ? '#1d1d1b' : '#111110'

  if (props.variant === 'emblem') {
    ctx.fillStyle = darkTile
    ctx.fillRect(0, 0, w, h)

    const rings = 3
    for (let i = 0; i < rings; i++) {
      const r = minSide * (0.18 + i * 0.1) + Math.sin(t * 2 + i) * 1.6 + burst * 4
      ctx.beginPath()
      ctx.arc(cx + px * 0.35, cy + py * 0.35, r, 0, Math.PI * 2)
      ctx.strokeStyle = i === 0 ? signal : 'rgba(246, 245, 242, 0.45)'
      ctx.lineWidth = i === 0 ? 2.2 : 1
      ctx.stroke()
    }

    ctx.save()
    ctx.translate(cx + px * 0.5, cy + py * 0.5)
    ctx.rotate(t * 0.7 + burst * 1.4)
    ctx.strokeStyle = '#f6f5f2'
    ctx.lineWidth = 2
    const arm = minSide * 0.24
    ctx.beginPath()
    ctx.moveTo(-arm, 0)
    ctx.lineTo(arm, 0)
    ctx.moveTo(0, -arm)
    ctx.lineTo(0, arm)
    ctx.stroke()
    ctx.restore()
    return
  }

  if (props.variant === 'pulse') {
    ctx.fillStyle = pointer.active ? darkTile : surface
    ctx.fillRect(0, 0, w, h)
    const bars = 7
    const barW = (w * 0.62) / bars
    const startX = w * 0.19
    for (let i = 0; i < bars; i++) {
      const wave = Math.abs(Math.sin(t * 2.4 + i * 0.65 + burst * 2))
      const bh = minSide * (0.16 + wave * 0.44)
      ctx.fillStyle = i === 3 ? signal : pointer.active ? '#f6f5f2' : ink
      ctx.fillRect(startX + i * barW + 2, cy - bh / 2, barW - 4, bh)
    }
    return
  }

  if (props.variant === 'orbit') {
    ctx.fillStyle = darkTile
    ctx.fillRect(0, 0, w, h)

    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(t * 0.45 + burst)
    ctx.strokeStyle = line
    ctx.lineWidth = 1.25
    ctx.beginPath()
    ctx.ellipse(0, 0, minSide * 0.34, minSide * 0.15, Math.PI / 6, 0, Math.PI * 2)
    ctx.stroke()
    ctx.beginPath()
    ctx.ellipse(0, 0, minSide * 0.34, minSide * 0.15, -Math.PI / 6, 0, Math.PI * 2)
    ctx.stroke()

    const dotX = Math.cos(t * 2.1) * minSide * 0.3
    const dotY = Math.sin(t * 2.1) * minSide * 0.14
    ctx.fillStyle = signal
    ctx.beginPath()
    ctx.arc(dotX, dotY, 4.5 + burst * 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
    return
  }

  // compass variant
  ctx.fillStyle = pointer.active ? signal : surface
  ctx.fillRect(0, 0, w, h)
  ctx.save()
  ctx.translate(cx, cy)
  const angle = pointer.active
    ? Math.atan2(pointer.y - 0.5, pointer.x - 0.5)
    : Math.sin(t * 1.1) * 0.8 + burst * 2
  ctx.rotate(angle)
  ctx.fillStyle = pointer.active ? '#f6f5f2' : ink
  ctx.beginPath()
  ctx.moveTo(minSide * 0.28, 0)
  ctx.lineTo(-minSide * 0.18, -minSide * 0.12)
  ctx.lineTo(-minSide * 0.1, 0)
  ctx.lineTo(-minSide * 0.18, minSide * 0.12)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
  void canvas
}

function renderOnce() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const targetW = Math.round(props.size * dpr)
  const targetH = Math.round(props.size * dpr)
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW
    canvas.height = targetH
  }

  ctx.save()
  ctx.scale(dpr, dpr)
  drawFrame(ctx, props.size, props.size, phase)
  ctx.restore()
}

function tick() {
  if (!isVisible) return
  if (!prefersReduced.value) {
    phase += pointer.active ? 0.032 : 0.016
    burst *= 0.9
  }
  renderOnce()
  if (!prefersReduced.value) {
    rafId = requestAnimationFrame(tick)
  }
}

function onPointerMove(e: PointerEvent) {
  if (!canvasRef.value) return
  const rect = canvasRef.value.getBoundingClientRect()
  pointer.x = (e.clientX - rect.left) / rect.width
  pointer.y = (e.clientY - rect.top) / rect.height
  pointer.active = true
  if (prefersReduced.value) renderOnce()
}

function onPointerLeave() {
  pointer.active = false
  pointer.x = 0.5
  pointer.y = 0.5
  if (prefersReduced.value) renderOnce()
}

function onClick() {
  burst = 1.6
  if (prefersReduced.value) renderOnce()
}

watch(isDark, () => {
  renderOnce()
})

onMounted(() => {
  if (!canvasRef.value) return
  renderOnce()
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((entry) => entry.isIntersecting)
      isVisible = visible
      if (visible && !prefersReduced.value) {
        cancelAnimationFrame(rafId)
        rafId = requestAnimationFrame(tick)
      } else {
        cancelAnimationFrame(rafId)
      }
    },
    { threshold: 0.1 },
  )
  observer.observe(canvasRef.value)
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  observer?.disconnect()
})
</script>

<template>
  <button
    type="button"
    :aria-label="label"
    class="group relative inline-flex shrink-0 items-center justify-center border border-hairline bg-transparent p-0 transition-transform duration-150 active:scale-97"
    :style="{ width: `${size}px`, height: `${size}px` }"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
    @click="onClick"
  >
    <canvas
      ref="canvasRef"
      aria-hidden="true"
      class="block h-full w-full"
    />
  </button>
</template>
