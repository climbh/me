import { computed, ref } from 'vue'
import { applyHighlightTheme } from '../styles/highlight-themes'

type Theme = 'light' | 'dark'

const THEME_TRANSITION_DURATION = 640
let isThemeTransitioning = false

const current = ref<Theme>(
  typeof document === 'undefined' || document.documentElement.dataset.theme !== 'light' ? 'dark' : 'light',
)

applyHighlightTheme(current.value)

function applyTheme(theme: Theme) {
  current.value = theme
  document.documentElement.dataset.theme = theme
  applyHighlightTheme(theme)
  localStorage.setItem('site-theme', theme)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#171714' : '#ffffff')
}

interface ThemeTransitionGeometry {
  x: number
  y: number
  radius: number
}

/** 以主题按钮为圆心，计算略微超出视口四角的动画半径。 */
function getThemeTransitionGeometry(): ThemeTransitionGeometry {
  const trigger = document.querySelector<HTMLElement>('[data-theme-toggle]') ?? undefined
  const rect = trigger?.getBoundingClientRect()
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
  const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2
  const viewportRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  )

  return {
    x,
    y,
    radius: Math.ceil(viewportRadius * 1.4 + 2),
  }
}

/** 等待浏览器完成当前帧的最终样式绘制。 */
function nextAnimationFrame() {
  return new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
}

/** 使用仅包含背景色的圆层兜底，确保缩放动画始终由 GPU 流畅执行。 */
async function revealThemeWithDisc(theme: Theme, geometry: ThemeTransitionGeometry) {
  const { x, y, radius } = geometry
  const root = document.documentElement
  const trigger = document.querySelector<HTMLElement>('[data-theme-toggle]')
  const disc = document.createElement('div')
  const diameter = radius * 2
  const oldPaper = getComputedStyle(root).getPropertyValue('--paper')

  disc.className = 'theme-reveal-disc'
  disc.dataset.theme = theme
  disc.setAttribute('aria-hidden', 'true')
  disc.style.width = `${diameter}px`
  disc.style.height = `${diameter}px`
  disc.style.left = `${x}px`
  disc.style.top = `${y}px`

  root.style.setProperty('--theme-transition-old-paper', oldPaper)
  root.style.setProperty('--theme-transition-duration', `${THEME_TRANSITION_DURATION}ms`)
  root.classList.add('theme-disc-transitioning', 'theme-transitioning')
  trigger?.classList.add('theme-toggle--transitioning')
  document.body.append(disc)
  void disc.offsetWidth
  applyTheme(theme)

  try {
    await new Promise<void>((resolve) => {
      const timeout = window.setTimeout(resolve, THEME_TRANSITION_DURATION + 100)

      disc.addEventListener('animationend', () => {
        window.clearTimeout(timeout)
        resolve()
      }, { once: true })
      disc.classList.add('theme-reveal-disc--active')
    })

    // animationend 触发时颜色 transition 的最后一帧可能尚未绘制。
    await nextAnimationFrame()
  }
  finally {
    root.classList.add('theme-transition-settling')
    root.classList.remove('theme-disc-transitioning', 'theme-transitioning')
    root.style.removeProperty('--theme-transition-old-paper')
    trigger?.classList.remove('theme-toggle--transitioning')
    void root.offsetWidth

    await nextAnimationFrame()
    disc.remove()
    root.classList.remove('theme-transition-settling')
    root.style.removeProperty('--theme-transition-duration')
  }
}

/** 从主题按钮向全屏扩散切换主题，并尊重用户的减少动态效果设置。 */
function transitionTheme(theme: Theme) {
  if (isThemeTransitioning) return

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReducedMotion) {
    applyTheme(theme)
    return
  }

  const geometry = getThemeTransitionGeometry()

  isThemeTransitioning = true
  const reveal = revealThemeWithDisc(theme, geometry)

  void reveal
    .catch(() => applyTheme(theme))
    .finally(() => {
      isThemeTransitioning = false
    })
}

export function useTheme() {
  const isDark = computed(() => current.value === 'dark')
  const toggleTheme = () => transitionTheme(isDark.value ? 'light' : 'dark')
  return { isDark, toggleTheme }
}
