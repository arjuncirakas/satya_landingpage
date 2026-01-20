import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    dedupe: ['lucide-react'],
  },
  optimizeDeps: {
    include: ['lucide-react'],
    force: true,
  },
})