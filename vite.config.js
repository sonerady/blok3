import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
const api = process.env.API_TARGET || 'https://blok-3-server-production.up.railway.app'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: api,
        changeOrigin: true,
      },
      // Canlıda vercel.json yönlendirir
      '^/konserler$': {
        target: api,
        changeOrigin: true,
        rewrite: () => '/api/blok3/events/page',
      },
    },
  },
})
