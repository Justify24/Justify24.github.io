import { defineConfig, presetWind3 } from 'unocss'

export default defineConfig({
  presets: [
    presetWind3(),
  ],
  outputToCssLayers: true,
  theme: {
    colors: {
      canvas: '#f6f5f2',
      surface: '#eae8e2',
      hairline: '#d6d4cd',
      ink: '#111110',
      muted: '#686660',
      signal: '#d94f2b',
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
