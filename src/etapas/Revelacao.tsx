import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Botao, Escrito, Ramo, Surgir } from '../componentes/Basicos'
import { Raspadinha } from '../componentes/Raspadinha'
import { Segurar } from '../componentes/Segurar'
import { SeloDeCera } from '../componentes/SeloDeCera'
import type { PropsEtapa } from './comum'

type Fase = 'envelope' | 'quebrando' | 'abrindo' | 'saindo' | 'vale' | 'final'

const PROXIMA: Partial<Record<Fase, { fase: Fase; ms: number }>> = {
  quebrando: { fase: 'abrindo', ms: 600 },
  abrindo: { fase: 'saindo', ms: 800 },
  saindo: { fase: 'vale', ms: 1300 },
}

const EASE = [0.22, 0.61, 0.36, 1] as const

export function Revelacao({ c, aoRecomecar }: PropsEtapa) {
  const r = c.revelacao
  const v = r.vale
  const reduzir = useReducedMotion()
  const [fase, setFase] = useState<Fase>('envelope')
  const [raspado, setRaspado] = useState(false)

  // a sequência do envelope anda sozinha depois que o selo quebra
  useEffect(() => {
    const seguinte = PROXIMA[fase]
    if (!seguinte) return
    const t = setTimeout(() => setFase(seguinte.fase), reduzir ? 150 : seguinte.ms)
    return () => clearTimeout(t)
  }, [fase, reduzir])

  const noEnvelope = fase === 'envelope' || fase === 'quebrando' || fase === 'abrindo' || fase === 'saindo'
  const abaAberta = fase === 'abrindo' || fase === 'saindo'

  return (
    <AnimatePresence mode="wait">
      {noEnvelope && (
        <motion.div
          key="envelope"
          className="etapa"
          exit={{ opacity: 0, y: reduzir ? 0 : 24 }}
          transition={{ duration: 0.45 }}
        >
          {/* some quando o selo quebra, para a aba aberta não passar por cima do texto */}
          <motion.div initial={false} animate={{ opacity: fase === 'envelope' ? 1 : 0 }} transition={{ duration: 0.4 }}>
            <Surgir como="p" className="kicker">
              {r.kicker}
            </Surgir>
            <Surgir como="h2" className="titulo" atraso={0.2}>
              {r.titulo}
            </Surgir>
            <Surgir como="p" className="texto" atraso={0.4}>
              {r.texto}
            </Surgir>
          </motion.div>

          <Surgir atraso={0.7}>
            <div className="envelope">
              <div className="envelope-fundo" />
              <motion.div
                className="envelope-vale"
                style={{ zIndex: 1 }}
                initial={false}
                animate={{ y: fase === 'saindo' && !reduzir ? '-62%' : '0%' }}
                transition={{ duration: 1.1, ease: EASE }}
              >
                {v.rotulo}
              </motion.div>
              <svg
                className="envelope-bolso"
                viewBox="0 0 300 200"
                preserveAspectRatio="none"
                style={{ zIndex: 2 }}
                aria-hidden="true"
              >
                <polygon className="lado" points="0,0 150,112 0,200" />
                <polygon className="lado" points="300,0 150,112 300,200" />
                <polygon className="base" points="0,200 150,96 300,200" />
              </svg>
              <motion.svg
                className="envelope-aba"
                viewBox="0 0 300 200"
                preserveAspectRatio="none"
                style={{ zIndex: abaAberta ? 0 : 3 }}
                initial={false}
                animate={{ rotateX: abaAberta && !reduzir ? 180 : 0, opacity: abaAberta && reduzir ? 0 : 1 }}
                transition={{ duration: 0.8, ease: EASE }}
                aria-hidden="true"
              >
                <polygon points="0,0 150,118 300,0" />
              </motion.svg>

              {fase !== 'saindo' && (
                <div className="selo" data-quebrado={fase !== 'envelope'}>
                  <Segurar
                    duracaoMs={1600}
                    rotulo={r.instrucaoSelo}
                    tamanho={92}
                    onCompleto={() => setFase('quebrando')}
                  >
                    <SeloDeCera monograma={r.monograma} quebrado={fase !== 'envelope'} />
                  </Segurar>
                </div>
              )}
            </div>
          </Surgir>

          <motion.p
            className="texto italico"
            style={{ fontSize: 18, marginTop: 22 }}
            animate={{ opacity: fase === 'envelope' ? 1 : 0 }}
          >
            {r.instrucaoSelo}
          </motion.p>
        </motion.div>
      )}

      {fase === 'vale' && (
        <motion.div
          key="vale"
          className="etapa"
          initial={{ opacity: 0, y: reduzir ? 0 : 36, scale: reduzir ? 1 : 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="vale">
            <p className="kicker">{v.rotulo}</p>
            <p className="vale-para">
              <small>para</small>
              <span className="script">{v.para}</span>
            </p>
            <Raspadinha rotulo={v.rotuloRaspar} rotuloAcessivel={v.instrucaoRaspar} onRevelado={() => setRaspado(true)}>
              <p className="vale-finalidade">{v.finalidade}</p>
              <p className="vale-valor">{v.valor}</p>
            </Raspadinha>
            <p className="vale-de">
              de <span className="script">{v.de}</span>
            </p>
          </div>

          {!raspado ? (
            <p className="texto italico" style={{ fontSize: 18 }}>
              {v.instrucaoRaspar}
            </p>
          ) : (
            <div className="mensagem" aria-live="polite">
              {r.mensagem.map((p, i) => (
                <Surgir key={i} como="p" atraso={0.8 + i * 1.1}>
                  {p}
                </Surgir>
              ))}
              <Surgir className="acoes" atraso={1.4 + r.mensagem.length * 1.1}>
                <Botao onClick={() => setFase('final')}>{r.botaoMensagem}</Botao>
              </Surgir>
            </div>
          )}
        </motion.div>
      )}

      {fase === 'final' && (
        <motion.div
          key="final"
          className="etapa final"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="titulo">
            <Surgir atraso={0.3}>{r.final.linha}</Surgir>
            <Escrito atraso={0.9} duracao={1.9}>
              {r.final.nome}
            </Escrito>
          </h2>
          <Surgir atraso={2.8}>
            <Ramo />
            <p className="assinatura">
              {r.final.despedida}
              <span className="script">{r.final.assinatura}</span>
            </p>
          </Surgir>
          <Surgir className="acoes" atraso={4}>
            <Botao variante="discreto" onClick={aoRecomecar}>
              {r.recomecar}
            </Botao>
          </Surgir>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
