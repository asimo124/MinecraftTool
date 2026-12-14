import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'

export default defineConfig(({ command, mode }) => {
  // Without it the built app would call its own address and get web pages back.
  if (command === 'build' && !loadEnv(mode, process.cwd()).VITE_API_URL) {
    throw new Error('VITE_API_URL is not set. Copy .env.example to .env.production and set the live API address.')
  }

  return {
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
  }
})
