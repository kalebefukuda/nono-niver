import type { Conteudo } from '../tipos'

export type PropsEtapa = {
  c: Conteudo
  aoConcluir: () => void
  aoRecomecar: () => void
  /** true só na primeira abertura, para a entrada mais lenta */
  entrada: boolean
}
