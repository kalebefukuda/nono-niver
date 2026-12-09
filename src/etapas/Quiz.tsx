import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Botao, Surgir } from '../componentes/Basicos'
import { vibrar } from '../lib/utilidades'
import type { PropsEtapa } from './comum'

export function Quiz({ c, aoConcluir }: PropsEtapa) {
  const q = c.quiz
  const [indice, setIndice] = useState(0)
  const [escolha, setEscolha] = useState<number | null>(null)
  const fim = indice >= q.perguntas.length
  const pergunta = q.perguntas[indice]

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={fim ? 'fim' : indice}
        className="etapa"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.35 }}
      >
        {!fim ? (
          <>
            <p className="kicker">
              {q.kicker} · <span className="numero">{indice + 1}/{q.perguntas.length}</span>
            </p>
            {indice === 0 && <p className="texto italico" style={{ margin: '0 0 10px' }}>{q.titulo}</p>}
            <h2 className="titulo" style={{ fontSize: 'clamp(27px, 7.6vw, 34px)' }}>
              {pergunta.pergunta}
            </h2>
            <ul className="opcoes">
              {pergunta.opcoes.map((o, idx) => (
                <li key={o.texto}>
                  <button
                    type="button"
                    className="opcao"
                    aria-pressed={escolha === idx}
                    disabled={escolha !== null && escolha !== idx}
                    onClick={() => {
                      if (escolha !== null) return
                      setEscolha(idx)
                      vibrar(12)
                    }}
                  >
                    {o.texto}
                  </button>
                </li>
              ))}
            </ul>
            <p className="resposta" aria-live="polite">
              {escolha !== null ? pergunta.opcoes[escolha].resposta : ''}
            </p>
            <div className="acoes" style={{ visibility: escolha !== null ? 'visible' : 'hidden', marginTop: 12 }}>
              <Botao
                disabled={escolha === null}
                onClick={() => {
                  setEscolha(null)
                  setIndice((n) => n + 1)
                }}
              >
                {q.botaoProxima}
              </Botao>
            </div>
          </>
        ) : (
          <>
            <p className="kicker">{q.kicker}</p>
            <h2 className="titulo">{q.fechamento}</h2>
            <Surgir className="acoes" atraso={0.5}>
              <Botao onClick={aoConcluir}>{q.botao}</Botao>
            </Surgir>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
