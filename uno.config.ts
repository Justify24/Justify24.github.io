import { defineConfig, presetWind3 } from 'unocss'

export default defineConfig({
  presets: [
    presetWind3(),
  ],
  outputToCssLayers: true,
  theme: {
    colors: {
      canvas: 'rgb(var(--rgb-canvas))',
      surface: 'rgb(var(--rgb-surface))',
      hairline: 'rgb(var(--rgb-hairline))',
      ink: 'rgb(var(--rgb-ink))',
      muted: 'rgb(var(--rgb-muted))',
      signal: 'rgb(var(--rgb-signal))',
    },
    fontFamily: {
      display: '"Bricolage Grotesque", system-ui, sans-serif',
      sans: '"Plus Jakarta Sans", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
  },
  shortcuts: {
    'editorial-grid': 'grid grid-cols-2 lg:grid-cols-4 gap-0 w-full',
    'col-span-split': 'col-span-2',
    'tabular-nums': '[font-variant-numeric:tabular-nums]',
  },
})
