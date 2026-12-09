import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Buque } from './Buque'
import { Moldura } from './Moldura'

type Props = {
  children: ReactNode
  flores: number
  /** Primeira abertura: a moldura se desenha e as flores entram */
  entrada: boolean
  legenda: { texto: string; contagem: string } | null
  rotuloVoltar: string
  onVoltar?: () => void
}

/** A "folha" do cartão: papel, moldura, flores do canto e o buquê de progresso. */
export function Papel({ children, flores, entrada, legenda, rotuloVoltar, onVoltar }: Props) {
  return (
    <div className="papel">
      <div className="folha">
        <div className="mancha mancha--esquerda" aria-hidden="true" />
        <div className="mancha mancha--direita" aria-hidden="true" />
        <Moldura desenhar={entrada} />

        <motion.img
          className="canto-flores"
          src="/ornamentos/canto-flores.webp"
          alt=""
          width={600}
          height={480}
          initial={entrada ? { opacity: 0, scale: 0.94 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
        />

        <motion.div
          initial={entrada ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.6 }}
        >
          <Buque flores={flores} />
        </motion.div>

        <AnimatePresence>
          {legenda && (
            <motion.p
              key={legenda.contagem}
              className="legenda-flor"
              role="status"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {legenda.texto}
              <span>{legenda.contagem}</span>
            </motion.p>
          )}
        </AnimatePresence>

        {onVoltar && (
          <button type="button" className="voltar" onClick={onVoltar}>
            ‹ {rotuloVoltar}
          </button>
        )}

        <main className="conteudo">{children}</main>
      </div>
    </div>
  )
}
