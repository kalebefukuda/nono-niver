import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  // O endereço do site fica só no .env.local (fora do git): o repositório é público
  // e o link é o que dá acesso à página. Sem ele, a prévia usa caminho relativo.
  const site = (loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL ?? '').replace(/\/+$/, '')

  return {
    plugins: [
      react(),
      {
        name: 'previa-do-link',
        transformIndexHtml: (html) => html.replaceAll('%OG_IMAGE%', `${site}/og.jpg`),
      },
    ],
    build: {
      target: 'es2020',
      // Nada vira data: URI: fontes e imagens saem como arquivo próprio (a CSP só libera 'self')
      assetsInlineLimit: 0,
    },
  }
})
