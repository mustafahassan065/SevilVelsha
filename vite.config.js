import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/pdfjs-dist|react-pdf|pdf-lib/.test(id)) return 'pdf'
          if (id.includes('framer-motion')) return 'motion'
          if (id.includes('gsap')) return 'gsap'
          if (id.includes('swiper')) return 'swiper'
          if (/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(id)) return 'react-vendor'
        },
      },
    },
  },
})