import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `--mode preview` produces a self-contained build with relative asset paths and
// hash-based routing, used only for the click-through preview. Production builds
// use absolute paths and real URLs (see scripts/prerender.mjs).
export default defineConfig(({ mode }) => ({
  base: mode === 'preview' ? './' : '/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    assetsInlineLimit: 0,
  },
}))
