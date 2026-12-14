import { useEffect, useId, useRef } from 'react'
import './Garland.css'

/*
 * Hanging marigold ladis, like the strings at a mandap entrance. A rope of
 * mango leaves runs across the top, and strands of genda flowers hang from it,
 * long at the edges and short in the middle so they frame the title. The
 * strands drop in and part from the centre, sway in the breeze, and swing
 * when a finger or cursor brushes past them.
 */


// A small seeded random, so the flowers look hand-made but render the same every time.
function seeded(seed) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

/*
 * The flowers are painted once as small images (yellow and orange genda, and a
 * rani pink rose) instead of being drawn from hundreds of SVG petals each time:
 * the garland looks the same and costs the browser far less to paint.
 */
const FLOWERS = ['yellow-a', 'yellow-b', 'orange-a', 'orange-b', 'rose']

const STRANDS = 25
const GAP = 14

// Strand lengths in flowers: a curtain that is long at the sides.
function strandLength(index) {
  const fromCentre = Math.abs(index - (STRANDS - 1) / 2) / ((STRANDS - 1) / 2)
  const wobble = [0, 1, -1, 0, 1][index % 5]
  return Math.round(4 + fromCentre ** 1.6 * 13 + wobble)
}

const strands = Array.from({ length: STRANDS }, (_, index) => {
  const rand = seeded(index + 7)
  const length = strandLength(index)
  return {
    length,
    items: Array.from({ length }, (_, f) => {
      // Mostly yellow genda, orange in a rhythm, and a rani pink rose now and then.
      const rose = index % 3 === 1 && f % 5 === 4
      const orange = (index + f) % 3 === 0
      return {
        symbol: rose ? 'rose' : `${orange ? 'orange' : 'yellow'}-${rand() > 0.5 ? 'a' : 'b'}`,
        size: rose ? 19 : 24 + rand() * 4,
        spin: Math.round(rand() * 360),
        nudge: (rand() - 0.5) * 2,
      }
    }),
    sway: 3.4 + (index % 4) * 0.45,
    drop: Math.abs(index - (STRANDS - 1) / 2) * 0.06,
  }
})

export default function Garland({ className = '' }) {
  const id = useId().replace(/:/g, '')
  const ref = useRef(null)

  // Strands near the pointer swing away from it, then settle.
  useEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let lastX = null
    let frame = 0
    const onMove = (event) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const box = root.getBoundingClientRect()
        const dx = lastX === null ? 0 : event.clientX - lastX
        lastX = event.clientX
        if (event.clientY < box.top || event.clientY > box.bottom || Math.abs(dx) < 2) return
        for (const strand of root.querySelectorAll('.garland__strand')) {
          const rect = strand.getBoundingClientRect()
          const near = event.clientX > rect.left - 14 && event.clientX < rect.right + 14
          if (!near || event.clientY > rect.bottom) continue
          const angle = Math.max(-14, Math.min(14, -dx * 0.9))
          strand.animate(
            [
              { rotate: '0deg' },
              { rotate: `${angle}deg` },
              { rotate: `${-angle * 0.55}deg` },
              { rotate: `${angle * 0.25}deg` },
              { rotate: '0deg' },
            ],
            { duration: 1800, easing: 'ease-out', composite: 'add' },
          )
        }
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className={`garland ${className}`.trim()} aria-hidden="true">
      <svg className="garland__defs" width="0" height="0">
        <defs>
          <linearGradient id={`${id}-leaf`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7d9b3c" />
            <stop offset="1" stopColor="#3f5a26" />
          </linearGradient>
          {FLOWERS.map((name) => (
            <symbol key={name} id={`${id}-${name}`} viewBox="-13 -13 26 26" overflow="visible">
              <image href={`/images/garland/${name}.webp`} x="-14" y="-14" width="28" height="28" />
            </symbol>
          ))}
        </defs>
      </svg>

      <svg className="garland__rope" viewBox="0 0 1000 46" preserveAspectRatio="none">
        <path d="M0 6 Q 500 18 1000 6" className="garland__cord" />
        <path d="M0 6 Q 500 18 1000 6" className="garland__cord garland__cord--twist" />
      </svg>

      <ul className="garland__leaves">
        {Array.from({ length: 26 }, (_, index) => (
          <li key={index} style={{ '--i': index, rotate: `${((index % 3) - 1) * 9}deg` }}>
            <svg viewBox="-10 0 20 40">
              <path d="M0 0 C 9 9, 9 27, 0 40 C -9 27, -9 9, 0 0 Z" fill={`url(#${id}-leaf)`} />
              <path d="M0 3 Q 1.5 20 0 37" className="garland__vein" />
            </svg>
          </li>
        ))}
      </ul>

      <ul className="garland__strands">
        {strands.map((strand, index) => (
          <li
            key={index}
            className="garland__strand"
            style={{
              '--x': `${(index / (STRANDS - 1)) * 100}%`,
              '--sway': `${strand.sway}s`,
              '--drop': `${strand.drop}s`,
            }}
          >
            <svg viewBox={`-15 -4 30 ${strand.length * GAP + 34}`}>
              <line x1="0" y1="-4" x2="0" y2={strand.length * GAP} className="garland__thread" />
              {strand.items.map((item, f) => {
                const cy = f * GAP + 9
                return (
                  <use
                    key={f}
                    href={`#${id}-${item.symbol}`}
                    x={item.nudge - item.size / 2}
                    y={cy - item.size / 2}
                    width={item.size}
                    height={item.size}
                    transform={`rotate(${item.spin} ${item.nudge} ${cy})`}
                  />
                )
              })}
              {/* A brass bell and a red tassel at the end of the strand */}
              <g transform={`translate(0 ${strand.length * GAP + 10})`}>
                <circle r="2.2" cy="-2" className="garland__bead" />
                <path d="M-4.5 6 Q -4.5 0 0 0 Q 4.5 0 4.5 6 L 5.5 8 L -5.5 8 Z" className="garland__bell" />
                <path d="M-2 9 L -3 21 M 0 9 L 0 22 M 2 9 L 3 21" className="garland__tassel" />
              </g>
            </svg>
          </li>
        ))}
      </ul>
    </div>
  )
}
