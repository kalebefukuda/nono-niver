// Garante que src/conteudo.ts exista.
// O arquivo real fica só na máquina (está no .gitignore, porque o repositório é público).
// Se ainda não existir, nasce como cópia do exemplo, que não tem nada da surpresa.
import { copyFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const destino = fileURLToPath(new URL('../src/conteudo.ts', import.meta.url))
const exemplo = fileURLToPath(new URL('../src/conteudo.exemplo.ts', import.meta.url))

if (!existsSync(destino)) {
  copyFileSync(exemplo, destino)
  console.log('src/conteudo.ts criado a partir do exemplo. Troque os textos pelos de verdade.')
}
