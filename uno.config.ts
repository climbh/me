import { defineConfig, presetWind3, transformerDirectives, transformerVariantGroup } from 'unocss'

export default defineConfig({
  theme: {
    breakpoints: {
      tablet: '801px',
      xl: '1280px',
    },
    colors: {
      accent: 'var(--accent)',
      ink: 'var(--ink)',
      'ink-soft': 'var(--ink-soft)',
      line: 'var(--line)',
      'line-strong': 'var(--line-strong)',
      paper: 'var(--paper)',
      'paper-raised': 'var(--paper-raised)',
    },
    fontFamily: {
      latin: 'var(--latin)',
      sans: 'var(--sans)',
      serif: 'var(--serif)',
    },
  },
  presets: [presetWind3()],
  transformers: [transformerDirectives(), transformerVariantGroup()],
})
