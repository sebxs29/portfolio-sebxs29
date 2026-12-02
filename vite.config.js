import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// PARA LOS ALIAS @
import path from 'path'

// PARA EL CSS
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
