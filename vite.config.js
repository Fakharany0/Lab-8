import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createApi } from './server/api.js'

function mountApi(server) {
  server.middlewares.use('/api', createApi())
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'mini-twitter-api',
      configureServer: mountApi,
      configurePreviewServer: mountApi,
    },
  ],
})
