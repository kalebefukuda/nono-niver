const CHAVE = 'nono-niver:etapa'

/** Progresso salvo no próprio aparelho: se a tela bloquear, ela continua de onde parou. */
export function lerEtapa(total: number): number {
  try {
    const valor = Number(localStorage.getItem(CHAVE))
    return Number.isInteger(valor) && valor >= 0 && valor < total ? valor : 0
  } catch {
    return 0
  }
}

export function salvarEtapa(etapa: number) {
  try {
    localStorage.setItem(CHAVE, String(etapa))
  } catch {
    // aba anônima ou armazenamento bloqueado: segue sem salvar
  }
}

export function limparProgresso() {
  try {
    localStorage.removeItem(CHAVE)
  } catch {
    // idem
  }
}

/** Vibração curta. Só funciona no Android; no iPhone o navegador ignora. */
export function vibrar(padrao: number | number[]) {
  try {
    // o navegador só deixa vibrar depois de um toque de verdade na página
    const ativo = navigator.userActivation?.hasBeenActive ?? true
    if (ativo && 'vibrate' in navigator) navigator.vibrate(padrao)
  } catch {
    // sem vibração, sem problema
  }
}

/** Dias inteiros entre uma data AAAA-MM-DD e hoje, no fuso do aparelho. */
export function diasDesde(iso: string, hoje = new Date()): number {
  const [ano, mes, dia] = iso.split('-').map(Number)
  const inicio = new Date(ano, mes - 1, dia)
  const agora = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate())
  return Math.max(0, Math.round((agora.getTime() - inicio.getTime()) / 86_400_000))
}

export function preencher(modelo: string, valores: Record<string, string | number>) {
  return modelo.replace(/\{(\w+)\}/g, (_, chave: string) => String(valores[chave] ?? ''))
}

/** Lê um token de cor do CSS (para desenhar no canvas com as mesmas cores do resto). */
export function corDoTema(nome: string, padrao: string) {
  const valor = getComputedStyle(document.documentElement).getPropertyValue(nome).trim()
  return valor || padrao
}
