import { Botao, Escrito, Ramo, Surgir } from '../componentes/Basicos'
import type { PropsEtapa } from './comum'

export function Abertura({ c, aoConcluir, entrada }: PropsEtapa) {
  const a = c.abertura
  // Na primeira vez, espera a moldura se desenhar antes do texto entrar
  const t = entrada ? 1 : 0.25

  return (
    <>
      <Surgir como="p" className="kicker" atraso={1.0 * t}>
        {a.kicker}
      </Surgir>
      <h1 className="titulo">
        <Surgir atraso={1.3 * t}>{a.linha}</Surgir>
        <Escrito atraso={1.8 * t} duracao={1.6}>
          {a.nome}
        </Escrito>
      </h1>
      <Surgir atraso={3.0 * t}>
        <Ramo />
        {a.paragrafos.map((p) => (
          <p key={p} className="texto">
            {p}
          </p>
        ))}
      </Surgir>
      <Surgir className="acoes" atraso={3.6 * t}>
        <Botao onClick={aoConcluir}>{a.botao}</Botao>
      </Surgir>
    </>
  )
}
