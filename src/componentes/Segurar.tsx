import { useEffect, useRef, useState, type ReactNode } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { vibrar } from '../lib/utilidades'

type Props = {
  duracaoMs: number
  rotulo: string
  onCompleto: () => void
  /** Chamado quando ela solta antes do fim (com o progresso de 0 a 1) */
  onSoltou?: (progresso: number) => void
  mostrarSegundos?: boolean
  tamanho?: number
  /** Conteúdo próprio no centro (ex.: o selo de cera) */
  children?: ReactNode
  className?: string
}

/**
 * Botão de "segurar para confirmar", com um anel dourado que vai se fechando.
 * Funciona com toque, mouse e teclado (espaço ou Enter pressionado).
 */
export function Segurar({
  duracaoMs,
  rotulo,
  onCompleto,
  onSoltou,
  mostrarSegundos = false,
  tamanho = 136,
  children,
  className,
}: Props) {
  const reduzir = useReducedMotion()
  const progresso = useMotionValue(0)
  // sem isso a ponta arredondada do traço vira um pontinho com progresso zero
  const visivel = useTransform(progresso, (p) => (p > 0.002 ? 1 : 0))
  const totalSegundos = Math.ceil(duracaoMs / 1000)
  const [segurando, setSegurando] = useState(false)
  const [restante, setRestante] = useState(totalSegundos)
  const inicio = useRef<number | null>(null)
  const quadro = useRef(0)
  const concluido = useRef(false)
  const callbacks = useRef({ onCompleto, onSoltou })
  callbacks.current = { onCompleto, onSoltou }

  function comecar() {
    if (concluido.current || inicio.current !== null) return
    const t0 = performance.now()
    inicio.current = t0
    setSegurando(true)
    vibrar(8)
    const passo = () => {
      if (inicio.current !== t0) return
      const p = Math.min(1, (performance.now() - t0) / duracaoMs)
      progresso.set(p)
      setRestante(Math.max(0, Math.ceil((duracaoMs * (1 - p)) / 1000)))
      if (p >= 1) {
        concluido.current = true
        inicio.current = null
        setSegurando(false)
        vibrar([18, 50, 30])
        callbacks.current.onCompleto()
        return
      }
      quadro.current = requestAnimationFrame(passo)
    }
    quadro.current = requestAnimationFrame(passo)
  }

  function parar(soltou: boolean) {
    cancelAnimationFrame(quadro.current)
    if (inicio.current === null || concluido.current) return
    inicio.current = null
    setSegurando(false)
    const p = progresso.get()
    if (soltou && p > 0.04) callbacks.current.onSoltou?.(p)
    animate(progresso, 0, { duration: reduzir ? 0 : 0.5, ease: 'easeOut' })
    setRestante(totalSegundos)
  }

  // Se a tela apagar ou ela trocar de aba, conta como soltar
  useEffect(() => {
    const aoEsconder = () => document.hidden && parar(true)
    document.addEventListener('visibilitychange', aoEsconder)
    return () => {
      document.removeEventListener('visibilitychange', aoEsconder)
      cancelAnimationFrame(quadro.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <button
      type="button"
      className={`segurar ${className ?? ''}`}
      style={{ width: tamanho, height: tamanho }}
      data-segurando={segurando}
      aria-label={rotulo}
      onPointerDown={(e) => {
        try {
          e.currentTarget.setPointerCapture(e.pointerId)
        } catch {
          // alguns navegadores recusam a captura; o gesto funciona mesmo assim
        }
        comecar()
      }}
      onPointerUp={() => parar(true)}
      onPointerCancel={() => parar(true)}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault()
          comecar()
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') parar(true)
      }}
      onBlur={() => parar(false)}
    >
      <svg className="anel" viewBox="0 0 100 100" aria-hidden="true">
        <circle className="trilho" cx="50" cy="50" r="48" />
        <motion.circle className="progresso" cx="50" cy="50" r="48" style={{ pathLength: progresso, opacity: visivel }} />
      </svg>
      {children ??
        (mostrarSegundos && segurando ? (
          <span className="segurar-segundos" aria-hidden="true">
            {restante}
          </span>
        ) : (
          <span className="segurar-rotulo">{rotulo}</span>
        ))}
    </button>
  )
}
