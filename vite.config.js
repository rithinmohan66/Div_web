import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',

  plugins: [react()],

  build: {
    outDir: 'dist',
    minify: 'esbuild',
    cssMinify: true,
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor-animation';
          }
          if (id.includes('node_modules/lightgallery')) {
            return 'vendor-gallery';
          }
          if (id.includes('node_modules/pdf-lib')) {
            return 'vendor-pdf';
          }
        }
      }
    }
  },

  optimizeDeps: {
    include: ['react', 'react-dom'],
    exclude: ['react-router-dom', 'framer-motion', 'pdf-lib', 'lightgallery']
  }
});