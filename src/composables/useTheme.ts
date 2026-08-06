import { computed, ref } from 'vue'
import { applyHighlightTheme } from '../styles/highlight-themes'

type Theme = 'light' | 'dark'

const current = ref<Theme>(
  typeof document === 'undefined' || document.documentElement.dataset.theme !== 'dark' ? 'light' : 'dark',
)

applyHighlightTheme(current.value)

function applyTheme(theme: Theme) {
  current.value = theme
  document.documentElement.dataset.theme = theme
  applyHighlightTheme(theme)
  localStorage.setItem('site-theme', theme)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#171714' : '#ffffff')
}

export function useTheme() {
  const isDark = computed(() => current.value === 'dark')
  const toggleTheme = () => applyTheme(isDark.value ? 'light' : 'dark')
  return { isDark, toggleTheme }
}
