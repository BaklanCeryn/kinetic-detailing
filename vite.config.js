import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { booking } from './booking.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_TG_')
  const setup = (server) => {
    server.middlewares.use('/api/booking', booking(env))
  }
  return {
    envPrefix: 'PUBLIC_',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'booking',
        configureServer: setup,
        configurePreviewServer: setup,
      },
    ],
  }
})
