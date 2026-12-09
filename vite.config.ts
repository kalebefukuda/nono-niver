import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    // Nada vira data: URI: fontes e imagens saem como arquivo próprio (a CSP só libera 'self')
    assetsInlineLimit: 0,
  },
})
