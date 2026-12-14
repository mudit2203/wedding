import { photoSources } from '../data/photos.js'
import { placeholder } from './placeholder.js'
import './Photo.css'

/**
 * One of the couple's photos, at the right size, with a blurred preview behind
 * it while it loads. `shape` frames it: 'rect' (default), 'arch' (a jharokha
 * arch) or 'polaroid'. Photos load as the guest scrolls near them, except
 * `eager` ones (near the top of a page); `priority` also puts one first in line.
 */
export default function Photo({
  id,
  shape = 'rect',
  sizes = '(min-width: 60rem) 30vw, 90vw',
  ratio,
  caption,
  priority = false,
  eager = priority,
  className = '',
  children,
}) {
  const photo = photoSources(id)
  if (!photo) return null

  return (
    <figure className={`photo photo--${shape} ${className}`.trim()}>
      <div className="photo__frame" style={{ aspectRatio: ratio ?? photo.ratio, ...placeholder(photo.preview, photo.focus) }}>
        <img
          src={photo.src}
          srcSet={photo.srcSet}
          sizes={sizes}
          alt={photo.alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          style={{ objectPosition: photo.focus }}
        />
        {children}
      </div>
      {caption && <figcaption className="photo__caption">{caption}</figcaption>}
    </figure>
  )
}
