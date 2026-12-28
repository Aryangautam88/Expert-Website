import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite'
import { createApi } from './server/api.js'
import { openDatabase } from './server/database.js'

function attachApi(server: ViteDevServer | PreviewServer) {
  const db = openDatabase()
  server.middlewares.use(createApi(db))
  server.httpServer?.once('close', () => db.close())
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'shenron-api',
    configureServer: attachApi,
    configurePreviewServer: attachApi,
  }],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'react', test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/ }],
        },
      },
    },
  },
})
