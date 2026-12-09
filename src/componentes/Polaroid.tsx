import { motion, useReducedMotion } from 'motion/react'
import type { Foto } from '../tipos'

// Antes de revelar: a foto parece um filme instantâneo recém-saído, clarinho e sem cor
const VELADA = 'brightness(1.75) contrast(0.5) saturate(0.15) sepia(0.35)'
const REVELADA = 'brightness(1) contrast(1) saturate(1) sepia(0)'

export function Polaroid({ foto, revelada, numero }: { foto: Foto; revelada: boolean; numero: number }) {
  const reduzir = useReducedMotion()
  return (
    <>
      <span className="fita" aria-hidden="true" />
      <div className="polaroid-foto">
        {foto.arquivo ? (
          <motion.img
            src={`/fotos/${foto.arquivo}-800.webp`}
            srcSet={`/fotos/${foto.arquivo}-800.webp 800w, /fotos/${foto.arquivo}-1400.webp 1400w`}
            sizes="(max-width: 480px) 62vw, 250px"
            alt={foto.alt}
            draggable={false}
            decoding="async"
            style={{ objectPosition: foto.posicao ?? '50% 50%' }}
            initial={false}
            animate={{ filter: revelada ? REVELADA : VELADA }}
            transition={{ duration: reduzir ? 0.3 : 2.6, ease: [0.3, 0, 0.2, 1] }}
          />
        ) : (
          <motion.div
            className="polaroid-vazia"
            initial={false}
            animate={{ opacity: revelada ? 1 : 0.5 }}
            transition={{ duration: 1.2 }}
          >
            foto {numero}
          </motion.div>
        )}
      </div>
      <motion.p
        className="polaroid-legenda"
        initial={false}
        animate={{ opacity: revelada ? 1 : 0 }}
        transition={{ duration: 0.8, delay: revelada && !reduzir ? 1.2 : 0 }}
      >
        {foto.legenda}
      </motion.p>
    </>
  )
}
