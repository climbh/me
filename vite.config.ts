import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import { site } from './src/site'

/** 转义插入 HTML 的文本，避免站点名中的特殊字符改变标签结构。 */
function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

export default defineConfig({
  plugins: [
    {
      name: 'site-html-variables',
      transformIndexHtml(html) {
        return html.replaceAll('%SITE_NAME%', escapeHtml(site.name))
      },
    },
    UnoCSS(),
    vue(),
  ],
})
