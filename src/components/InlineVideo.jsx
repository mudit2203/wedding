import { useEffect, useRef } from 'react'
import { useInView } from '../hooks/useInView.js'
import './InlineVideo.css'

/**
 * A short video in an arch frame. Even its poster waits until the guest
 * scrolls near; the video loads and plays only once it is on screen, silently
 * and on loop: Jeevan Ki Dor is the only sound on the site.
 */
export default function InlineVideo({ src, poster, label }) {
  const ref = useRef(null)
  const [frame, near] = useInView({ threshold: 0, rootMargin: '600px 0px' })

  useEffect(() => {
    const video = ref.current
    if (!video || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.preload = 'auto'
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={frame} className="inline-video">
      <video ref={ref} src={src} poster={near ? poster : undefined} muted loop playsInline preload="none" aria-label={label} />
    </div>
  )
}
