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
    vue({
      template: {
        compilerOptions: {
          // <img-auto-parallax> 由库注册，交给浏览器按 WebComponent 渲染。
          isCustomElement: (tag) => tag === 'img-auto-parallax',
        },
      },
    }),
  ],
  // onnxruntime-web 自带 wasm 资源，预打包会破坏其资源路径，交给运行时按需加载。
  optimizeDeps: {
    exclude: ['onnxruntime-web'],
  },
})
