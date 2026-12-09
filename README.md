# nono-niver

Projeto pessoal. Experiência web estática, mobile-first (Vite + React + TypeScript).

## Conteúdo fica fora do repositório

O repositório é público, então o conteúdo pessoal **não é versionado**:

| Caminho | O que é | Versionado? |
|---|---|---|
| `src/conteudo.exemplo.ts` | Textos de exemplo, neutros | Sim |
| `src/conteudo.ts` | Textos de verdade | **Não** (`.gitignore`) |
| `_originais/` | Fotos originais | **Não** |
| `public/fotos/` | Fotos otimizadas, sem metadados | **Não** |

Na primeira execução, `src/conteudo.ts` é criado a partir do exemplo. Depois disso, edite só ele.

## Rodar localmente

```bash
npm install
npm run dev            # http://localhost:5173
npm run dev:celular    # expõe na rede local para abrir no celular
```

- `?reset` no endereço apaga o progresso salvo no aparelho.
- `?etapa=N` pula para a etapa N (só em desenvolvimento).

## Fotos

1. Coloque os arquivos originais em `_originais/` (JPG, PNG, WEBP, HEIC).
2. Rode `npm run fotos`.
3. Cole as linhas impressas em `memorias.fotos`, no `src/conteudo.ts`, e escreva `alt` e `legenda`.

O script só corrige a rotação, redimensiona proporcionalmente (800 e 1400 px) e converte para WEBP.
Não recorta, não retoca e **remove EXIF/GPS** (nenhum metadado é copiado).

## Publicar

O deploy é feito da máquina local, nunca pelo GitHub (`git.deploymentEnabled: false` no `vercel.json`),
porque o conteúdo não está no repositório:

```bash
npm run publicar
```

Para a prévia do link (WhatsApp, iMessage) usar o endereço completo da imagem, copie `.env.example`
para `.env.local` e preencha `VITE_SITE_URL` com o endereço publicado. O endereço fica fora do
repositório de propósito: ter o link é o que dá acesso à página. Pelo mesmo motivo, o QR code do
cartão fica em `entrega/`, que também não vai para o git.

`vercel.json` define cabeçalhos de segurança (CSP restrita, HSTS, `frame-ancestors 'none'`,
`Permissions-Policy`) e `noindex`. Não há analytics, cookies nem chamadas a terceiros.
