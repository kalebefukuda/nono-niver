// Gera as versões web das fotos a partir dos originais.
//
// - Lê de _originais/ (fica só na máquina, nunca vai para o git).
// - Só corrige a orientação, redimensiona proporcionalmente e converte para WebP.
//   Nenhum filtro, retoque ou IA: o rosto de vocês sai exatamente como na foto.
// - Os metadados (EXIF, incluindo a localização GPS do celular) não são copiados.
// - Fotos HEIC do iPhone são convertidas antes com o `sips` do macOS.
//
// Uso: coloque os arquivos em _originais/ e rode `npm run fotos`.
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { extname, join, parse } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ORIGEM = fileURLToPath(new URL('../_originais/', import.meta.url))
const DESTINO = fileURLToPath(new URL('../public/fotos/', import.meta.url))
const LARGURAS = [800, 1400]
const ACEITAS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff', '.heic', '.heif'])

function nomeSeguro(nome) {
  return nome
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

if (!existsSync(ORIGEM)) {
  console.error('Crie a pasta _originais/ na raiz do projeto e coloque as fotos lá.')
  process.exit(1)
}

await mkdir(DESTINO, { recursive: true })
const temporaria = await mkdtemp(join(tmpdir(), 'nono-fotos-'))
const arquivos = (await readdir(ORIGEM))
  .filter((a) => ACEITAS.has(extname(a).toLowerCase()))
  .sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true }))

if (arquivos.length === 0) {
  console.error('Nenhuma foto encontrada em _originais/.')
  process.exit(1)
}

const gerados = []
try {
  for (const arquivo of arquivos) {
    const { name, ext } = parse(arquivo)
    const nome = nomeSeguro(name)
    let entrada = join(ORIGEM, arquivo)

    if (['.heic', '.heif'].includes(ext.toLowerCase())) {
      if (process.platform !== 'darwin') {
        console.warn(`Pulando ${arquivo}: converta HEIC para JPEG antes (fora do macOS).`)
        continue
      }
      const jpeg = join(temporaria, `${nome}.jpg`)
      execFileSync('sips', ['-s', 'format', 'jpeg', entrada, '--out', jpeg], { stdio: 'ignore' })
      entrada = jpeg
    }

    for (const largura of LARGURAS) {
      await sharp(entrada)
        .rotate() // aplica a orientação do EXIF antes de descartá-lo
        .resize({ width: largura, withoutEnlargement: true })
        .webp({ quality: 82, effort: 5 })
        .toFile(join(DESTINO, `${nome}-${largura}.webp`))
    }
    gerados.push(nome)
    console.log(`ok  ${arquivo} -> ${nome}`)
  }
} finally {
  await rm(temporaria, { recursive: true, force: true })
}

console.log('\nCole em src/conteudo.ts (memorias.fotos) e escreva as legendas:\n')
for (const nome of gerados) {
  console.log(`      { arquivo: '${nome}', alt: '', legenda: '' },`)
}
