import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { corDoTema, vibrar } from '../lib/utilidades'

const LIMIAR = 0.48 // fração raspada que revela tudo

/** Área dourada que ela raspa com o dedo para descobrir o que está embaixo. */
export function Raspadinha({
  rotulo,
  rotuloAcessivel,
  onRevelado,
  children,
}: {
  rotulo: string
  rotuloAcessivel: string
  onRevelado: () => void
  children: ReactNode
}) {
  const caixa = useRef<HTMLDivElement>(null)
  const tela = useRef<HTMLCanvasElement>(null)
  const ultimo = useRef<{ x: number; y: number } | null>(null)
  const movimentos = useRef(0)
  const [revelado, setRevelado] = useState(false)
  const reveladoRef = useRef(false)

  function revelar() {
    if (reveladoRef.current) return
    reveladoRef.current = true
    setRevelado(true)
    vibrar([12, 40, 12])
    onRevelado()
  }

  useEffect(() => {
    const canvas = tela.current
    const el = caixa.current
    if (!canvas || !el) return
    let cancelado = false

    const pintar = async () => {
      await document.fonts.ready.catch(() => undefined)
      if (cancelado) return
      const dpr = Math.min(window.devicePixelRatio || 1, 3)
      const { width, height } = el.getBoundingClientRect()
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.scale(dpr, dpr)

      // folha dourada: as cores vêm dos tokens do CSS
      const grad = ctx.createLinearGradient(0, 0, width, height)
      grad.addColorStop(0, corDoTema('--ouro-folha-1', '#a9844f'))
      grad.addColorStop(0.45, corDoTema('--ouro-folha-2', '#e4cf9f'))
      grad.addColorStop(1, corDoTema('--ouro-folha-3', '#c4a26a'))
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // granulado metálico
      for (let i = 0; i < (width * height) / 28; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,250,235,0.22)' : 'rgba(90,60,30,0.12)'
        ctx.fillRect(Math.random() * width, Math.random() * height, 1.2, 1.2)
      }

      ctx.fillStyle = corDoTema('--tinta-forte', '#553150')
      ctx.globalAlpha = 0.6
      ctx.font = `italic 600 22px ${corDoTema('--fonte-serif', 'serif')}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(rotulo, width / 2, height / 2)
      ctx.globalAlpha = 1
    }
    pintar()
    return () => {
      cancelado = true
    }
  }, [rotulo])

  function ponto(e: React.PointerEvent<HTMLCanvasElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  function raspar(de: { x: number; y: number }, ate: { x: number; y: number }) {
    const canvas = tela.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 38
    ctx.beginPath()
    ctx.moveTo(de.x, de.y)
    ctx.lineTo(ate.x + 0.01, ate.y)
    ctx.stroke()
    ctx.globalCompositeOperation = 'source-over'

    movimentos.current++
    if (movimentos.current % 6 === 0) conferir(canvas, ctx)
  }

  function conferir(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
    let limpos = 0
    let total = 0
    const passo = 4 * 6 // amostra 1 a cada 6 pixels
    for (let i = 3; i < data.length; i += passo) {
      total++
      if (data[i] < 40) limpos++
    }
    if (limpos / total >= LIMIAR) revelar()
  }

  return (
    <div className="raspadinha" ref={caixa}>
      <div className="raspadinha-conteudo" aria-hidden={!revelado}>
        {children}
      </div>
      <motion.canvas
        ref={tela}
        className="raspadinha-tela"
        role="img"
        aria-label={rotuloAcessivel}
        initial={false}
        animate={{ opacity: revelado ? 0 : 1 }}
        transition={{ duration: 0.9 }}
        style={{ pointerEvents: revelado ? 'none' : 'auto' }}
        onPointerDown={(e) => {
          try {
            e.currentTarget.setPointerCapture(e.pointerId)
          } catch {
            // idem: segue sem captura
          }
          const p = ponto(e)
          ultimo.current = p
          raspar(p, p)
        }}
        onPointerMove={(e) => {
          if (!ultimo.current) return
          const p = ponto(e)
          raspar(ultimo.current, p)
          ultimo.current = p
        }}
        onPointerUp={() => (ultimo.current = null)}
        onPointerCancel={() => (ultimo.current = null)}
      />
      {!revelado && (
        <button type="button" className="visualmente-oculto" onClick={revelar}>
          {rotuloAcessivel}
        </button>
      )}
    </div>
  )
}
