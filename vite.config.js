import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base './' makes the build work on GitHub Pages under any repo name
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
  ],
  base: './',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'lucide-react'],
          i18n: [
            './src/i18n/ui.ts',
            './src/i18n/projects-selected-i18n.ts',
            './src/i18n/cvData.json',
          ],
        },
      },
    },
  },
});
