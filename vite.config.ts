import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  // O conteúdo das lições vai no pacote principal; 150 kB comprimido é aceitável.
  build: { chunkSizeWarningLimit: 900 },
});
