import { useInView } from '../hooks/useInView.js'
import './Illustration.css'

/*
 * Hand-painted figures used as small accents: the groom (RSVP) and a trio of
 * folk musicians (Celebrations). Each is a transparent cut-out in
 * /images/illustrations, in two widths, as WebP (AVIF was dropped: some
 * browsers failed to decode its transparency).
 */
const art = {
  groom: { widths: [220, 440], ratio: 440 / 1014 },
  musicians: { widths: [480, 960], ratio: 960 / 601 },
}

const srcSet = (name) =>
  art[name].widths.map((width) => `/images/illustrations/${name}-${width}.webp ${width}w`).join(', ')

/**
 * `motion` adds a gentle loop once the figure is in view: 'bob' (musicians
 * keeping time). `from` sets the side it drifts in from.
 */
export default function Illustration({ name, sizes, motion, from, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.2 })
  const { widths, ratio } = art[name]
  const classes = [
    'illustration',
    `illustration--${name}`,
    motion && `illustration--${motion}`,
    from && `illustration--from-${from}`,
    inView && 'is-in',
    className,
  ]

  return (
    <div ref={ref} className={classes.filter(Boolean).join(' ')} aria-hidden="true">
      <picture>
        <img
          src={`/images/illustrations/${name}-${widths[0]}.webp`}
          srcSet={srcSet(name)}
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
