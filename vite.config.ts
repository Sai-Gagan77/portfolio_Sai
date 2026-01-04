import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/portfolio_Sai/',
  plugins: [react()],
  root: '.', // Serve from the current directory
  build: {
    outDir: 'dist',
  }
});