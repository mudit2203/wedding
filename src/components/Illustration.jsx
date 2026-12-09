import { useInView } from '../hooks/useInView.js'
import './Illustration.css'

/*
 * Hand-painted figures used as small accents: the bride, the groom and a trio
 * of folk musicians. Each is a transparent cut-out in /images/illustrations,
 * in two widths, as AVIF with a WebP fallback.
 */
const art = {
  bride: { widths: [300, 600], ratio: 600 / 655 },
  groom: { widths: [220, 440], ratio: 440 / 1014 },
  musicians: { widths: [480, 960], ratio: 960 / 601 },
}

const srcSet = (name, type) =>
  art[name].widths.map((width) => `/images/illustrations/${name}-${width}.${type} ${width}w`).join(', ')

/**
 * `motion` adds a gentle loop once the figure is in view: 'sway' (a lehenga
 * swirl) or 'bob' (musicians keeping time). `from` sets the side it drifts
 * in from. `flip` mirrors it so it can face the other way.
 */
export default function Illustration({ name, sizes, motion, from, flip = false, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.2 })
  const { widths, ratio } = art[name]
  const classes = [
    'illustration',
    `illustration--${name}`,
    motion && `illustration--${motion}`,
    from && `illustration--from-${from}`,
    flip && 'illustration--flip',
    inView && 'is-in',
    className,
  ]

  return (
    <div ref={ref} className={classes.filter(Boolean).join(' ')} aria-hidden="true">
      <picture>
        <source type="image/avif" srcSet={srcSet(name, 'avif')} sizes={sizes} />
        <img
          src={`/images/illustrations/${name}-${widths[0]}.webp`}
          srcSet={srcSet(name, 'webp')}
          sizes={sizes}
          alt=""
          loading="lazy"
          decoding="async"
          width={widths[0]}
          height={Math.round(widths[0] / ratio)}
        />
      </picture>
    </div>
  )
}
