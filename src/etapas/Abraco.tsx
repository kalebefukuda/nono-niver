import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Botao, Surgir } from '../componentes/Basicos'
import { Segurar } from '../componentes/Segurar'
import type { PropsEtapa } from './comum'

export function Abraco({ c, aoConcluir }: PropsEtapa) {
  const a = c.abraco
  const [feito, setFeito] = useState(false)
  const [tentativas, setTentativas] = useState(0)
  const mensagem = tentativas > 0 ? a.soltou[(tentativas - 1) % a.soltou.length] : ''

  return (
    <>
      <p className="kicker">{a.kicker}</p>
      <h2 className="titulo">{feito ? a.concluido : a.titulo}</h2>

      <AnimatePresence mode="wait">
        {!feito ? (
          <motion.div
            key="segurando"
            className="etapa"
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3 }}
          >
            <p className="texto">{a.texto}</p>
            <div className="acoes" style={{ marginTop: 30 }}>
              <Segurar
                duracaoMs={a.segundos * 1000}
                rotulo={a.rotulo}
                mostrarSegundos
                tamanho={140}
                onSoltou={() => setTentativas((n) => n + 1)}
                onCompleto={() => setFeito(true)}
              />
            </div>
            <p className="resposta" aria-live="polite" style={{ fontSize: 18 }}>
              {mensagem}
            </p>
          </motion.div>
        ) : (
          <Surgir key="feito" className="acoes" atraso={0.4}>
            <Botao onClick={aoConcluir}>{a.botao}</Botao>
          </Surgir>
        )}
      </AnimatePresence>
    </>
  )
}
