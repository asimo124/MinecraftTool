import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [
    vue({
      template: { compilerOptions: { isCustomElement: (tag) => tag === 'iconify-icon' } },
    }),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  css: {
    // The template's SCSS uses @import.
    preprocessorOptions: { scss: { silenceDeprecations: ['import'] } },
  },
  // The API's CORS settings allow this port.
  server: { port: 5173, strictPort: true },
  test: { environment: 'happy-dom' },
})
