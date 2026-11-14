import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from /FixMyStreet/, set through VITE_BASE in the deploy workflow.
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 3000,      // Ensure Vite runs on 3000
    host: '0.0.0.0', // Allows external access inside Docker
  },
})
