import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Botao, Surgir } from '../componentes/Basicos'
import type { PropsEtapa } from './comum'

export function Beijos({ c, aoConcluir }: PropsEtapa) {
  const b = c.beijos
  const reduzir = useReducedMotion()
  const [feito, setFeito] = useState(false)

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={feito ? 'aprovado' : 'missao'}
        className="etapa"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.35 }}
      >
        {!feito ? (
          <>
            <p className="kicker">{b.kicker}</p>
            <h2 className="titulo">{b.titulo}</h2>
            <p className="texto">{b.texto}</p>
            <div className="acoes">
              <Botao onClick={() => setFeito(true)}>{b.botaoFeito}</Botao>
            </div>
          </>
        ) : (
          <>
            <motion.span
              className="carimbo"
              initial={reduzir ? { opacity: 0 } : { opacity: 0, scale: 1.8, rotate: -2 }}
              animate={{ opacity: 0.9, scale: 1, rotate: -8 }}
              transition={{ duration: 0.35, ease: [0.3, 1.4, 0.5, 1] }}
            >
              {b.carimbo}
            </motion.span>
            <Surgir como="h2" className="titulo" atraso={0.5}>
              {b.concluido}
            </Surgir>
            <Surgir className="acoes" atraso={0.9}>
              <Botao onClick={aoConcluir}>{b.botao}</Botao>
            </Surgir>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
