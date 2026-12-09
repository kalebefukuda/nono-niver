import { motion, useReducedMotion } from 'motion/react'

/**
 * O buquê do canto inferior direito, que é o indicador de progresso.
 *
 * É a mesma aquarela do cartão. Uma máscara revela cada flor como tinta se espalhando
 * no papel; as folhas aparecem desde o começo. Com as cinco, a imagem aparece inteira,
 * idêntica ao cartão.
 */
const LARGURA = 553
const ALTURA = 370

// Regiões de cada flor, em pixels da imagem original
const FLORES = [
  { cx: 330, cy: 296, r: 80 }, // flor clarinha do meio
  { cx: 492, cy: 166, r: 94 }, // flor de cima
  { cx: 444, cy: 318, r: 114 }, // flor grande de baixo
  { cx: 540, cy: 252, r: 60 }, // flor da borda
  { cx: 480, cy: 56, r: 64 }, // botão no alto
]

export const TOTAL_FLORES = FLORES.length

export function Buque({ flores }: { flores: number }) {
  const reduzir = useReducedMotion()
  const completo = flores >= TOTAL_FLORES

  return (
    <svg className="buque" viewBox={`0 0 ${LARGURA} ${ALTURA}`} aria-hidden="true">
      <defs>
        <filter id="buque-borda" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="11" result="ruido" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="ruido"
            scale="40"
            xChannelSelector="R"
            yChannelSelector="G"
            result="deslocado"
          />
          <feGaussianBlur in="deslocado" stdDeviation="7" />
        </filter>
        <mask id="buque-mascara" maskUnits="userSpaceOnUse" x="0" y="0" width={LARGURA} height={ALTURA}>
          <g filter="url(#buque-borda)">
            {/* folhas e galhos, visíveis desde o início */}
            <ellipse cx="138" cy="318" rx="140" ry="62" fill="#fff" />
            {FLORES.map((f, i) => (
              <motion.circle
                key={i}
                cx={f.cx}
                cy={f.cy}
                fill="#fff"
                initial={false}
                animate={{ r: flores > i ? f.r : 0 }}
                transition={{ duration: reduzir ? 0 : 2, ease: [0.22, 0.61, 0.36, 1], delay: reduzir ? 0 : 0.35 }}
              />
            ))}
          </g>
          <motion.rect
            width={LARGURA}
            height={ALTURA}
            fill="#fff"
            initial={false}
            animate={{ opacity: completo ? 1 : 0 }}
            transition={{ duration: reduzir ? 0 : 1.2, delay: reduzir ? 0 : 1.4 }}
          />
        </mask>
      </defs>
      <image href="/ornamentos/buque.webp" width={LARGURA} height={ALTURA} mask="url(#buque-mascara)" />
    </svg>
  )
}
