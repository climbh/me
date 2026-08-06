// 在这里分别选择 Highlight.js 的亮色与深色主题。
// 可用主题位于 node_modules/highlight.js/styles/。
import lightThemeCss from 'highlight.js/styles/github.css?inline'
import darkThemeCss from 'highlight.js/styles/base16/atelier-heath.min.css?inline'

export type HighlightTheme = 'light' | 'dark'

const styleId = 'highlight-js-theme'

export function applyHighlightTheme(theme: HighlightTheme) {
  if (typeof document === 'undefined') return

  let style = document.querySelector<HTMLStyleElement>(`#${styleId}`)
  if (!style) {
    style = document.createElement('style')
    style.id = styleId
    document.head.append(style)
  }

  style.textContent = theme === 'dark' ? darkThemeCss : lightThemeCss
}
