import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/auth': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/habits': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/pets': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/rewards': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/icons': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/quotes': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
    },
  },
})