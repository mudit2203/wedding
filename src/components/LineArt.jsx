import './LineArt.css'

/*
 * Fine gold line drawings that decorate the site: rajnigandha,
 * a lotus, a matka (kalash) and a Jaipur skyline. Each is a small static SVG
 * in /images/line, purely decorative.
 */
// Each drawing's proportions, so its space is held before it loads.
const SIZES = {
  jaipur: [800, 186],
  lotus: [300, 190],
  matka: [240, 320],
  rajnigandha: [140, 395],
}

export default function LineArt({ name, className = '', eager = false }) {
  const [width, height] = SIZES[name] ?? []
  return (
    <img
      src={`/images/line/${name}.svg`}
      width={width}
      height={height}
      alt=""
      aria-hidden="true"
      loading={eager ? 'eager' : 'lazy'}
      className={`line-art line-art--${name} ${className}`.trim()}
    />
  )
}
