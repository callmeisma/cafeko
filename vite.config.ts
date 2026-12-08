import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  base: '/',
  // The SSR bundle is only used at build time by scripts/prerender.mjs
  build: isSsrBuild ? { copyPublicDir: false } : {},
}))
