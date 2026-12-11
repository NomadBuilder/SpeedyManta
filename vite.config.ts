import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        b: resolve(__dirname, 'b/index.html'),
        process: resolve(__dirname, 'process/index.html'),
        learn: resolve(__dirname, 'learn/index.html'),
      },
    },
  },
})
