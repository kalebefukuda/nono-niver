import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Botao, Surgir } from '../componentes/Basicos'
import { vibrar } from '../lib/utilidades'
import type { PropsEtapa } from './comum'

export function Identidade({ c, aoConcluir }: PropsEtapa) {
  const i = c.identidade
  const [escolha, setEscolha] = useState<number | null>(null)
  const opcao = escolha === null ? null : i.opcoes[escolha]
  const confirmada = opcao?.correta ?? false

  return (
    <>
      <Surgir como="p" className="kicker">
        {i.kicker}
      </Surgir>
      <Surgir como="h2" className="titulo" atraso={0.1}>
        {i.titulo}
      </Surgir>
      <Surgir como="p" className="texto italico" atraso={0.25}>
        {i.pergunta}
      </Surgir>

      <Surgir atraso={0.4} className="etapa">
        <ul className="opcoes">
          {i.opcoes.map((o, idx) => (
            <li key={o.texto}>
              <button
                type="button"
                className="opcao"
                aria-pressed={escolha === idx}
                disabled={confirmada && escolha !== idx}
                onClick={() => {
                  if (confirmada) return
                  setEscolha(idx)
                  vibrar(o.correta ? 14 : [10, 40, 10])
                }}
              >
                {o.texto}
              </button>
            </li>
          ))}
        </ul>
      </Surgir>

      <AnimatePresence mode="wait">
        <motion.p
          key={escolha ?? 'nada'}
          className="resposta"
          aria-live="polite"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {opcao?.resposta ?? ''}
        </motion.p>
      </AnimatePresence>

      <div className="acoes" style={{ visibility: confirmada ? 'visible' : 'hidden' }}>
        <Botao onClick={aoConcluir} disabled={!confirmada}>
          {i.botao}
        </Botao>
      </div>
    </>
  )
}
