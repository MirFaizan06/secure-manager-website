import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // React and core dependencies
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          // Framer Motion (animation library)
          'framer-motion': ['framer-motion'],
          // Helmet (SEO)
          'helmet': ['react-helmet-async'],
          // Firebase
          'firebase': ['firebase/app', 'firebase/functions']
        }
      }
    },
    // Increase chunk size warning limit to 600KB (we're splitting now)
    chunkSizeWarningLimit: 600,
    // Enable minification with esbuild (faster and built-in)
    minify: 'esbuild',
    // Remove console.logs and debuggers in production
    esbuild: {
      drop: ['console', 'debugger']
    }
  }
})
