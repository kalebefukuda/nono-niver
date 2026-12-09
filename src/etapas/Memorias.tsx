import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Botao, Surgir } from '../componentes/Basicos'
import { Polaroid } from '../componentes/Polaroid'
import { diasDesde, preencher, vibrar } from '../lib/utilidades'
import type { PropsEtapa } from './comum'

// Rotação de cada foto na mesa, como se tivessem sido largadas ali
const GIROS = [-3, 2.6, -1.4, 3.4, -2.2, 1.6]

export function Memorias({ c, aoConcluir }: PropsEtapa) {
  const m = c.memorias
  const reduzir = useReducedMotion()
  const [indice, setIndice] = useState(0)
  const [reveladas, setReveladas] = useState<Set<number>>(() => new Set())
  const [direcao, setDirecao] = useState(1)
  const fim = indice >= m.fotos.length

  function revelar(i: number) {
    if (reveladas.has(i)) return
    setReveladas((r) => new Set(r).add(i))
    vibrar(10)
  }

  function proxima(sentido = 1) {
    if (!reveladas.has(indice)) {
      revelar(indice)
      return
    }
    setDirecao(sentido)
    setIndice((n) => n + 1)
  }

  // até 3 fotos visíveis na pilha, a de cima por último
  const visiveis = m.fotos.map((foto, i) => ({ foto, i })).slice(indice, indice + 3).reverse()

  if (fim) {
    return (
      <>
        <Surgir como="p" className="kicker">
          {m.kicker}
        </Surgir>
        <Surgir como="h2" className="titulo" atraso={0.2}>
          <span className="numero">{preencher(m.fechamento, { dias: diasDesde(c.inicioNamoro) })}</span>
        </Surgir>
        <Surgir className="acoes" atraso={0.8}>
          <Botao onClick={aoConcluir}>{m.botao}</Botao>
        </Surgir>
      </>
    )
  }

  return (
    <>
      <p className="kicker">{m.kicker}</p>
      <p className="texto italico" style={{ margin: 0, fontSize: 18, maxWidth: '30ch' }}>
        {m.instrucao}
      </p>

      <div className="pilha">
        <AnimatePresence initial={false} custom={direcao}>
          {visiveis.map(({ foto, i }) => {
            const doTopo = i === indice
            const profundidade = i - indice
            return (
              <motion.div
                key={i}
                className="polaroid"
                style={{ zIndex: 10 - profundidade }}
                custom={direcao}
                initial={{ opacity: 0, scale: 0.94, rotate: GIROS[i % GIROS.length] }}
                animate={{
                  opacity: 1,
                  scale: 1 - profundidade * 0.03,
                  y: profundidade * 6,
                  rotate: GIROS[i % GIROS.length],
                  x: 0,
                }}
                exit={{
                  x: reduzir ? 0 : direcao * 420,
                  rotate: reduzir ? 0 : direcao * 18,
                  opacity: 0,
                  transition: { duration: reduzir ? 0.2 : 0.55, ease: [0.4, 0, 0.6, 1] },
                }}
                transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
                drag={doTopo ? 'x' : false}
                dragSnapToOrigin
                dragElastic={0.85}
                onTap={() => doTopo && revelar(i)}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 80 || Math.abs(info.velocity.x) > 500) {
                    proxima(info.offset.x < 0 ? -1 : 1)
                  }
                }}
                aria-hidden={!doTopo}
              >
                <Polaroid foto={foto} revelada={reveladas.has(i)} numero={i + 1} />
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      <p className="contador">
        {indice + 1} / {m.fotos.length}
      </p>
      <div className="acoes" style={{ marginTop: 4 }}>
        <Botao variante="discreto" onClick={() => proxima(1)}>
          {reveladas.has(indice) ? m.botaoProxima : m.botaoRevelar}
        </Botao>
      </div>
    </>
  )
}
