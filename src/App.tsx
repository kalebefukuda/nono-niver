import { useEffect, useRef, useState, type ComponentType } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { conteudo } from './conteudo'
import { TOTAL_FLORES } from './componentes/Buque'
import { Papel } from './componentes/Papel'
import { lerEtapa, limparProgresso, preencher, salvarEtapa } from './lib/utilidades'
import type { PropsEtapa } from './etapas/comum'
import { Abertura } from './etapas/Abertura'
import { Identidade } from './etapas/Identidade'
import { Beijos } from './etapas/Beijos'
import { Quiz } from './etapas/Quiz'
import { Abraco } from './etapas/Abraco'
import { Memorias } from './etapas/Memorias'
import { Carta } from './etapas/Carta'
import { Revelacao } from './etapas/Revelacao'

/** A ordem da jornada. `flor: true` = concluir a etapa acrescenta uma flor ao buquê. */
const ETAPAS: { id: string; Componente: ComponentType<PropsEtapa>; flor: boolean }[] = [
  { id: 'abertura', Componente: Abertura, flor: false },
  { id: 'identidade', Componente: Identidade, flor: false },
  { id: 'beijos', Componente: Beijos, flor: true },
  { id: 'quiz', Componente: Quiz, flor: true },
  { id: 'abraco', Componente: Abraco, flor: true },
  { id: 'memorias', Componente: Memorias, flor: true },
  { id: 'carta', Componente: Carta, flor: true },
  { id: 'revelacao', Componente: Revelacao, flor: false },
]

function etapaInicial(): number {
  const params = new URLSearchParams(window.location.search)
  // ?reset limpa o progresso salvo (para você testar quantas vezes quiser)
  if (params.has('reset')) {
    limparProgresso()
    window.history.replaceState(null, '', window.location.pathname)
    return 0
  }
  // ?etapa=N pula direto para uma etapa, só no ambiente de desenvolvimento
  if (import.meta.env.DEV && params.has('etapa')) {
    const n = Number(params.get('etapa'))
    if (Number.isInteger(n) && n >= 0 && n < ETAPAS.length) return n
  }
  return lerEtapa(ETAPAS.length)
}

function contarFlores(etapa: number) {
  return Math.min(TOTAL_FLORES, ETAPAS.slice(0, etapa).filter((e) => e.flor).length)
}

export function App() {
  const [inicial] = useState(etapaInicial)
  const [etapa, setEtapa] = useState(inicial)
  const [entrada, setEntrada] = useState(inicial === 0)
  const [pronto, setPronto] = useState(false)
  const [legenda, setLegenda] = useState<{ texto: string; contagem: string } | null>(null)
  const floresAntes = useRef(contarFlores(inicial))
  const flores = contarFlores(etapa)

  // Espera as fontes (até 1,5s) para a caligrafia não piscar com outra letra
  useEffect(() => {
    let ativo = true
    const limite = new Promise((r) => setTimeout(r, 1500))
    Promise.race([document.fonts.ready, limite]).finally(() => ativo && setPronto(true))
    return () => {
      ativo = false
    }
  }, [])

  useEffect(() => {
    salvarEtapa(etapa)
  }, [etapa])

  // Legenda "mais uma flor" sempre que o buquê ganha uma
  useEffect(() => {
    if (flores > floresAntes.current) {
      setLegenda({
        texto: conteudo.flores.legenda,
        contagem: preencher(conteudo.flores.rotuloLegenda, { n: flores, total: TOTAL_FLORES }),
      })
      const t = setTimeout(() => setLegenda(null), 3600)
      floresAntes.current = flores
      return () => clearTimeout(t)
    }
    floresAntes.current = flores
  }, [flores])

  function avancar() {
    setEntrada(false)
    setEtapa((n) => Math.min(n + 1, ETAPAS.length - 1))
  }

  function voltar() {
    setLegenda(null)
    setEtapa((n) => Math.max(0, n - 1))
  }

  function recomecar() {
    limparProgresso()
    setLegenda(null)
    setEtapa(0)
  }

  if (!pronto) {
    return (
      <div className="papel">
        <div className="folha" aria-busy="true" />
      </div>
    )
  }

  const { id, Componente } = ETAPAS[etapa]
  const podeVoltar = etapa > 0 && etapa < ETAPAS.length - 1

  return (
    <MotionConfig reducedMotion="user">
      <Papel
        flores={flores}
        entrada={entrada}
        legenda={legenda}
        rotuloVoltar={conteudo.voltar}
        onVoltar={podeVoltar ? voltar : undefined}
      >
        <AnimatePresence mode="wait">
          <motion.section
            key={id}
            className="etapa"
            aria-label={id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <Componente c={conteudo} aoConcluir={avancar} aoRecomecar={recomecar} entrada={entrada} />
          </motion.section>
        </AnimatePresence>
      </Papel>
    </MotionConfig>
  )
}
