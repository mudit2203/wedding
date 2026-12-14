import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

const SoundContext = createContext(null)

const TRACK = '/audio/jeevan-ki-dor.mp3'
const VOLUME = 0.55
const FADE_MS = 400
// Remembers, for this visit, whether the guest has the music on, so a reload
// carries on where they left it instead of going silent.
const MUSIC_KEY = 'mh-music'

function remembered() {
  try {
    return sessionStorage.getItem(MUSIC_KEY)
  } catch {
    return null
  }
}

function remember(value) {
  try {
    sessionStorage.setItem(MUSIC_KEY, value)
  } catch {
    // Blocked storage only means a reload starts silent.
  }
}

/**
 * Owns the one background track, Jeevan Ki Dor. It lives above the routes, so
 * it plays on uninterrupted from page to page.
 *
 * - Browsers only allow sound after a tap, so `start()` is called from the
 *   diya tap in the opening (or the sound button).
 * - It fades in and out instead of cutting, where the browser allows a volume
 *   change (iPhones keep the volume fixed and simply play or pause).
 * - It rests while the tab is hidden or the phone is locked, and carries on
 *   when the guest comes back, unless they paused it themselves.
 * - After a reload the opening is skipped; if the music was on, it picks up
 *   again on the guest's first tap anywhere.
 */
export function SoundProvider({ children }) {
  const audioRef = useRef(null)
  const fadeRef = useRef(0)
  // What the guest wants (music on or off), as opposed to what is audible during a fade.
  const wantRef = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = new Audio()
    audio.src = TRACK
    audio.preload = 'none'
    audio.loop = true
    audio.volume = VOLUME
    audioRef.current = audio

    const onPlay = () => {
      wantRef.current = true
      setPlaying(true)
    }
    // A pause we didn't ask for (a phone call, the lock-screen controls) counts
    // as the guest's choice. Pauses while the page is hidden are our own.
    const onPause = () => {
      if (document.hidden) return
      wantRef.current = false
      setPlaying(false)
    }
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)

    if ('mediaSession' in navigator && 'MediaMetadata' in window) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: 'Jeevan Ki Dor', artist: 'Manubha & Himanshu' })
    }

    return () => {
      cancelAnimationFrame(fadeRef.current)
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [])

  // Moves the volume to `to` over FADE_MS, then calls `done`.
  const fade = useCallback((to, done) => {
    const audio = audioRef.current
    cancelAnimationFrame(fadeRef.current)
    const from = audio.volume
    const began = performance.now()
    const step = (now) => {
      const t = Math.min(1, (now - began) / FADE_MS)
      audio.volume = from + (to - from) * t
      if (t < 1) fadeRef.current = requestAnimationFrame(step)
      else done?.()
    }
    fadeRef.current = requestAnimationFrame(step)
  }, [])

  const play = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return Promise.resolve(false)
    wantRef.current = true
    setPlaying(true)
    if (!audio.paused) {
      // Caught mid fade-out: bring it straight back up.
      fade(VOLUME)
      return Promise.resolve(true)
    }
    cancelAnimationFrame(fadeRef.current)
    audio.volume = 0
    // play() must run inside the tap itself for iPhones to allow it.
    return audio
      .play()
      .then(() => {
        fade(VOLUME)
        return true
      })
      .catch(() => {
        audio.volume = VOLUME
        wantRef.current = false
        setPlaying(false)
        return false
      })
  }, [fade])

  const pause = useCallback(() => {
    const audio = audioRef.current
    wantRef.current = false
    setPlaying(false)
    if (!audio || audio.paused) return
    fade(0, () => {
      audio.pause()
      audio.volume = VOLUME
    })
  }, [fade])

  const start = useCallback(() => {
    remember('on')
    play()
  }, [play])

  // Open the song's file ahead of the diya tap (only its first part, so the
  // page's own pictures aren't held up), so the music starts the moment the
  // flame lights.
  const prepare = useCallback(() => {
    const audio = audioRef.current
    if (!audio || !audio.paused || audio.preload !== 'none' || navigator.connection?.saveData) return
    audio.preload = 'metadata'
    audio.load()
  }, [])

  const toggle = useCallback(() => {
    if (wantRef.current) {
      remember('off')
      pause()
    } else {
      start()
    }
  }, [start, pause])

  // Rest while the page is hidden; carry on when the guest is back.
  useEffect(() => {
    let resume = false
    const onVisibility = () => {
      const audio = audioRef.current
      if (!audio) return
      if (document.hidden) {
        resume = wantRef.current
        cancelAnimationFrame(fadeRef.current)
        audio.pause()
        audio.volume = VOLUME
      } else if (resume) {
        resume = false
        play()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [play])

  // After a reload, pick the music up again on the first tap, if it was on.
  useEffect(() => {
    if (remembered() !== 'on') return
    // Only a real tap or key press counts as permission to play (a scroll doesn't).
    const events = ['click', 'keydown']
    const stop = () => events.forEach((type) => document.removeEventListener(type, onFirstTap, true))
    function onFirstTap(event) {
      // The sound button handles its own tap.
      if (event.target.closest?.('.sound')) return stop()
      if (wantRef.current) return stop()
      play().then((ok) => ok && stop())
    }
    events.forEach((type) => document.addEventListener(type, onFirstTap, true))
    return stop
  }, [play])

  return <SoundContext.Provider value={{ playing, prepare, start, toggle }}>{children}</SoundContext.Provider>
}

// eslint-disable-next-line react/only-export-components
export function useSound() {
  const value = useContext(SoundContext)
  if (!value) throw new Error('useSound must be used inside <SoundProvider>')
  return value
}
