import { defineConfig } from 'vite'
import releaseAssets from './scripts/releaseAssets.js'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), releaseAssets()],
  build: {
    rollupOptions: {
      output: {
        // The generated tables (the whole menu tree, both languages, every traced icon) are the
        // bulk of the bundle and never change while the UI is worked on: give them their own file.
        manualChunks: {
          'gtm-data': ['./src/menu/menuData.js', './src/menu/langData.js', './src/menu/vectorArt.js'],
          'site-content': ['./src/site/content/generated.js'],
        },
      },
    },
  },
})
