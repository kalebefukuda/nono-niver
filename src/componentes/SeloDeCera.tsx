import { motion, useReducedMotion } from 'motion/react'

// Borda irregular de cera derretida (100x100)
const CERA =
  'M50 4 C58 3 63 8 70 8 C78 9 82 15 87 21 C93 27 95 33 95 41 C97 48 94 54 96 61 C97 69 92 75 87 81 ' +
  'C82 87 76 89 69 93 C62 96 56 95 50 97 C43 98 37 95 30 93 C23 90 17 86 12 80 C7 74 5 68 4 60 ' +
  'C2 52 6 46 5 39 C5 31 9 25 14 19 C20 13 26 9 33 7 C39 5 44 5 50 4 Z'

// Rachadura: as duas metades se separam por essa linha em zigue-zague
const METADE_ESQUERDA = 'polygon(0 0, 54% 0, 46% 22%, 57% 41%, 44% 60%, 55% 79%, 47% 100%, 0 100%)'
const METADE_DIREITA = 'polygon(54% 0, 100% 0, 100% 100%, 47% 100%, 55% 79%, 44% 60%, 57% 41%, 46% 22%)'

function Desenho({ monograma }: { monograma: string }) {
  return (
    <svg className="selo-cera" viewBox="0 0 100 100" aria-hidden="true">
      <path className="cera" d={CERA} />
      <ellipse className="cera-brilho" cx="40" cy="34" rx="22" ry="14" />
      <circle className="cera-anel" cx="50" cy="50" r="33" />
      <text className="monograma-luz" x="51" y="65" textAnchor="middle">
        {monograma}
      </text>
      <text className="monograma" x="50" y="64" textAnchor="middle">
        {monograma}
      </text>
    </svg>
  )
}

/** Selo de cera lilás com monograma. Quando `quebrado`, racha ao meio e cai. */
export function SeloDeCera({ monograma, quebrado }: { monograma: string; quebrado: boolean }) {
  const reduzir = useReducedMotion()
  const t = { duration: reduzir ? 0.3 : 0.9, ease: [0.4, 0, 0.6, 1] as const }
  return (
    <>
      <motion.div
        style={{ position: 'absolute', inset: 0, clipPath: METADE_ESQUERDA }}
        initial={false}
        animate={quebrado ? { x: reduzir ? 0 : -22, y: reduzir ? 0 : 26, rotate: reduzir ? 0 : -22, opacity: 0 } : {}}
        transition={t}
      >
        <Desenho monograma={monograma} />
      </motion.div>
      <motion.div
        style={{ position: 'absolute', inset: 0, clipPath: METADE_DIREITA }}
        initial={false}
        animate={quebrado ? { x: reduzir ? 0 : 24, y: reduzir ? 0 : 30, rotate: reduzir ? 0 : 18, opacity: 0 } : {}}
        transition={{ ...t, delay: reduzir ? 0 : 0.05 }}
      >
        <Desenho monograma={monograma} />
      </motion.div>
    </>
  )
}
