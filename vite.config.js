import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  base: './',
  plugins: [
    vue(),
    {
      name: 'style-guide-pages',
      apply: 'build',
      config(config) {
        if (config.build?.lib || config.build?.rollupOptions?.input) return

        return {
          build: {
            rollupOptions: {
              input: {
                catalog: fileURLToPath(new URL('./index.html', import.meta.url)),
                standards: fileURLToPath(new URL('./standards/index.html', import.meta.url))
              }
            }
          }
        }
      }
    }
  ]
})
