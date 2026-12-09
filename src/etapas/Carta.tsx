import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Botao, Surgir } from '../componentes/Basicos'
import type { PropsEtapa } from './comum'

export function Carta({ c, aoConcluir }: PropsEtapa) {
  const k = c.carta
  const reduzir = useReducedMotion()
  const [aberta, setAberta] = useState(false)
  const papel = useRef<HTMLElement>(null)

  // cada parágrafo aparece como tinta secando, um depois do outro
  const intervalo = reduzir ? 0 : 1.1
  const inicio = reduzir ? 0 : 0.9
  const fimTexto = inicio + (k.paragrafos.length + 1) * intervalo

  // Se a carta for maior que o papel, ele rola sozinho acompanhando a tinta,
  // para ninguém tocar em "Continuar" sem ter visto o fim e a assinatura.
  useEffect(() => {
    if (!aberta || reduzir) return
    // mesma ordem dos filhos do papel: saudação, parágrafos, despedida, assinatura
    const atrasos = [inicio, ...k.paragrafos.map((_, i) => inicio + i * intervalo), inicio + k.paragrafos.length * intervalo, fimTexto]
    const timers = atrasos.map((atraso, j) =>
      setTimeout(() => {
        const el = papel.current
        const alvo = el?.children[j]
        if (!el || !alvo) return
        // 44px de folga: o trecho fica acima do esmaecido do rodapé
        const falta = alvo.getBoundingClientRect().bottom - el.getBoundingClientRect().bottom + 44
        if (falta > 0) el.scrollBy({ top: falta, behavior: 'smooth' })
      }, atraso * 1000 + 250),
    )
    return () => timers.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberta, reduzir])

  if (!aberta) {
    return (
      <>
        <Surgir como="p" className="kicker">
          {k.kicker}
        </Surgir>
        <Surgir como="h2" className="titulo" atraso={0.15}>
          {k.titulo}
        </Surgir>
        <Surgir atraso={0.4}>
          <button type="button" className="carta-fechada" onClick={() => setAberta(true)} aria-label={k.instrucao}>
            <span className="script" aria-hidden="true">
              {c.nomes.apelido}
            </span>
          </button>
        </Surgir>
        <Surgir atraso={0.6} className="acoes">
          <Botao variante="discreto" onClick={() => setAberta(true)}>
            {k.instrucao}
          </Botao>
        </Surgir>
      </>
    )
  }

  const tinta = (atraso: number) => ({
    initial: { opacity: 0, filter: reduzir ? 'blur(0px)' : 'blur(3px)' },
    animate: { opacity: 1, filter: 'blur(0px)' },
    transition: { duration: reduzir ? 0.3 : 1.3, delay: atraso, ease: [0.3, 0, 0.2, 1] as const },
  })

  return (
    <>
      <p className="kicker">{k.kicker}</p>
      <motion.article
        ref={papel}
        className="carta-papel"
        initial={reduzir ? { opacity: 0 } : { opacity: 0, scaleY: 0.35 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <motion.p className="script carta-saudacao" {...tinta(inicio - 0.3)}>
          {k.saudacao}
        </motion.p>
        {k.paragrafos.map((p, i) => (
          <motion.p key={i} {...tinta(inicio + i * intervalo)}>
            {p}
          </motion.p>
        ))}
        <motion.p className="carta-despedida" {...tinta(inicio + k.paragrafos.length * intervalo)}>
          {k.despedida}
        </motion.p>
        <motion.p className="script carta-assinatura" {...tinta(fimTexto)}>
          {k.assinatura}
        </motion.p>
      </motion.article>
      <Surgir className="acoes" atraso={fimTexto + 0.6}>
        <Botao onClick={aoConcluir}>{k.botao}</Botao>
      </Surgir>
    </>
  )
}
