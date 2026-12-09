import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Botao, Surgir } from '../componentes/Basicos'
import { Segurar } from '../componentes/Segurar'
import type { PropsEtapa } from './comum'

type Fase = 'missao' | 'fiscal' | 'bis' | 'aprovado'

export function Beijos({ c, aoConcluir }: PropsEtapa) {
  const b = c.beijos
  const f = b.fiscal
  const reduzir = useReducedMotion()
  const [fase, setFase] = useState<Fase>('missao')
  const [bisPedidos, setBisPedidos] = useState(0)

  const podePedirBis = bisPedidos < f.respostasBis.length

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={fase}
        className="etapa"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.35 }}
      >
        {fase === 'missao' && (
          <>
            <p className="kicker">{b.kicker}</p>
            <h2 className="titulo">{b.titulo}</h2>
            <p className="texto">{b.texto}</p>
            <div className="acoes">
              <Botao onClick={() => setFase('fiscal')}>{b.botaoFeito}</Botao>
            </div>
          </>
        )}

        {fase === 'fiscal' && (
          <>
            <p className="aviso-fiscal">{f.aviso}</p>
            <p className="kicker">{f.kicker}</p>
            <h2 className="titulo" style={{ fontSize: 'clamp(26px, 7.4vw, 32px)' }}>
              {f.pergunta}
            </h2>
            <div className="acoes" style={{ marginTop: 30 }}>
              <Segurar duracaoMs={1300} rotulo={f.aprovar} tamanho={124} onCompleto={() => setFase('aprovado')} />
              {podePedirBis ? (
                <Botao variante="discreto" onClick={() => setFase('bis')} style={{ marginTop: 12 }}>
                  {f.bis}
                </Botao>
              ) : (
                <p className="texto italico" style={{ fontSize: 17, marginTop: 12 }}>
                  {f.semMaisBis}
                </p>
              )}
            </div>
          </>
        )}

        {fase === 'bis' && (
          <>
            <p className="kicker">{f.kicker}</p>
            <h2 className="titulo">{f.respostasBis[bisPedidos]}</h2>
            <div className="acoes">
              <Botao
                onClick={() => {
                  setBisPedidos((n) => n + 1)
                  setFase('fiscal')
                }}
              >
                {f.botaoBisFeito}
              </Botao>
            </div>
          </>
        )}

        {fase === 'aprovado' && (
          <>
            <motion.span
              className="carimbo"
              initial={reduzir ? { opacity: 0 } : { opacity: 0, scale: 1.8, rotate: -2 }}
              animate={{ opacity: 0.9, scale: 1, rotate: -8 }}
              transition={{ duration: 0.35, ease: [0.3, 1.4, 0.5, 1] }}
            >
              {f.carimbo}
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
