import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: {
    manifest: !isSsrBuild,
    copyPublicDir: !isSsrBuild,
    // three.js is a single lazy chunk that only loads when a 3D view starts.
    chunkSizeWarningLimit: 1100,
  },
  ssr: isSsrBuild ? { noExternal: ['framer-motion', 'lucide-react'] } : undefined,
  server: { proxy: { '/api': 'http://localhost:3000' } },
}))
