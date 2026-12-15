import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Pictures normally load only as the guest scrolls near them, which on a slow
 * phone connection can leave a picture blurry for a moment as it arrives.
 * Once a page has settled, this fetches the rest of its pictures quietly, one
 * at a time from the top down, so they are ready before the guest gets there.
 * Skipped when the phone asks to save data.
 */
export function useWarmPictures() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (navigator.connection?.saveData) return
    let stopped = false
    let timer

    const next = () => {
      if (stopped) return
      const picture = document.querySelector('main img[loading="lazy"]')
      if (!picture) return
      picture.loading = 'eager'
      if (picture.complete) return next()
      picture.addEventListener('load', next, { once: true })
      picture.addEventListener('error', next, { once: true })
    }
    // Give the first screen's pictures the whole connection before starting.
    const start = () => (timer = setTimeout(next, 1500))

    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      stopped = true
      clearTimeout(timer)
      window.removeEventListener('load', start)
    }
  }, [pathname])
}
