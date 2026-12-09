import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'

const RAIO = 16

/** A linha fina do cartão, com os cantos recortados para dentro. */
export function Moldura({ desenhar }: { desenhar: boolean }) {
  const caixa = useRef<HTMLDivElement>(null)
  const [tamanho, setTamanho] = useState({ l: 0, a: 0 })

  useEffect(() => {
    const el = caixa.current
    if (!el) return
    const observador = new ResizeObserver(([entrada]) => {
      setTamanho({ l: entrada.contentRect.width, a: entrada.contentRect.height })
    })
    observador.observe(el)
    return () => observador.disconnect()
  }, [])

  const { l, a } = tamanho
  const r = RAIO
  // arcos com sweep 0 = cantos côncavos (recortados), como no cartão
  const d =
    l && a
      ? `M ${r} 0 H ${l - r} A ${r} ${r} 0 0 0 ${l} ${r} V ${a - r} A ${r} ${r} 0 0 0 ${l - r} ${a} ` +
        `H ${r} A ${r} ${r} 0 0 0 0 ${a - r} V ${r} A ${r} ${r} 0 0 0 ${r} 0 Z`
      : ''

  return (
    <div className="moldura" ref={caixa} aria-hidden="true">
      {d && (
        <svg width={l} height={a} viewBox={`0 0 ${l} ${a}`}>
          <motion.path
            d={d}
            initial={desenhar ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, ease: [0.45, 0, 0.2, 1] }}
          />
        </svg>
      )}
    </div>
  )
}
