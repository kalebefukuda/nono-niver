import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type BotaoProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: 'principal' | 'discreto'
}

export function Botao({ variante = 'principal', className, type = 'button', ...resto }: BotaoProps) {
  return <button type={type} className={`botao botao--${variante} ${className ?? ''}`} {...resto} />
}

/** Entrada padrão: fade + 10px de deslocamento, com atraso opcional. */
export function Surgir({
  children,
  atraso = 0,
  className,
  como = 'div',
}: {
  children: ReactNode
  atraso?: number
  className?: string
  como?: 'div' | 'p' | 'h1' | 'h2'
}) {
  const reduzir = useReducedMotion()
  const Componente = motion[como]
  return (
    <Componente
      className={className}
      initial={{ opacity: 0, y: reduzir ? 0 : 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: reduzir ? 0 : atraso, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </Componente>
  )
}

/** Palavra em caligrafia que aparece como se estivesse sendo escrita. */
export function Escrito({ children, atraso = 0, duracao = 1.5 }: { children: ReactNode; atraso?: number; duracao?: number }) {
  const reduzir = useReducedMotion()
  return (
    <motion.span
      className="script escrito"
      initial={reduzir ? { opacity: 0 } : { clipPath: 'inset(0% 100% 0% 0%)' }}
      animate={reduzir ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
      transition={{ duration: reduzir ? 0.4 : duracao, delay: reduzir ? 0 : atraso, ease: [0.5, 0, 0.25, 1] }}
    >
      {children}
    </motion.span>
  )
}

/** Raminho dourado de traço fino, no lugar de coração. */
export function Ramo() {
  return (
    <svg className="ramo" viewBox="0 0 132 18" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path d="M4 10 C 34 6, 98 14, 128 8" />
        <path d="M40 8.6 c 3 -5 9 -6 12 -6 c -2 4 -7 6 -12 6 z" />
        <path d="M58 9.6 c 3 4 8 6 12 6 c -1 -4 -7 -6 -12 -6 z" />
        <path d="M76 10.2 c 3 -5 9 -6 12 -6 c -2 4 -7 6 -12 6 z" />
      </g>
    </svg>
  )
}
