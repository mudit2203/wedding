import { lazy } from 'react'
import { reloadOnce } from './reloadOnce.js'

/*
 * Every page but Home is its own small chunk, so the first visit stays light.
 * Each chunk is fetched ahead of time (see `prefetchPages` and `prefetchFor`),
 * so by the time a guest taps a section its code is already there and the
 * page opens at once.
 */

const loaders = {
  '/story': () => import('./pages/Story.jsx'),
  '/couple': () => import('./pages/Couple.jsx'),
  '/celebrations': () => import('./pages/Celebrations.jsx'),
  '/venue': () => import('./pages/Venue.jsx'),
  '/contact': () => import('./pages/Contact.jsx'),
  '/rsvp': () => import('./pages/Rsvp.jsx'),
}

const loading = new Map()

function load(path) {
  if (!loading.has(path)) {
    const page = loaders[path]()
    // Forget a failed attempt, so the next tap tries again.
    page.catch(() => loading.delete(path))
    loading.set(path, page)
  }
  return loading.get(path)
}

/**
 * A page whose code failed to arrive. Usually the site was updated while it
 * was open: reload once to get the new version. Otherwise (no connection) the
 * error shows the "try again" message (see PageError in App.jsx).
 */
function page(importPage) {
  return lazy(() =>
    importPage().catch((error) => {
      if (reloadOnce()) return new Promise(() => {})
      throw error
    }),
  )
}

export const pages = {
  Story: page(() => load('/story')),
  Couple: page(() => load('/couple')),
  Celebrations: page(() => load('/celebrations')),
  Venue: page(() => load('/venue')),
  Contact: page(() => load('/contact')),
  Rsvp: page(() => load('/rsvp')),
  NotFound: page(() => import('./pages/NotFound.jsx')),
}

const preloaded = new Set()

/** Asks the browser for a picture now, picking the right size as an <img> would. */
function preloadImage({ srcSet, sizes }) {
  if (preloaded.has(srcSet)) return
  preloaded.add(srcSet)
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = 'image'
  link.imageSrcset = srcSet
  link.imageSizes = sizes
  document.head.append(link)
}

/**
 * Starts loading the page a link points to, e.g. '/celebrations/groom'. When
 * the guest is reaching for that link (`withPicture`), the page's first big
 * picture (src/data/lead.js, written into index.html) starts loading too.
 */
export function prefetchFor(pathname, withPicture = false) {
  const path = '/' + (pathname.split('/')[1] ?? '')
  const picture = window.__leadPictures?.[pathname]
  if (withPicture && picture) preloadImage(picture)
  if (loaders[path]) load(path).catch(() => {})
}

/**
 * Quietly loads every page once the guest starts using the site (the diya tap,
 * a scroll or a touch), so it never competes with the first screen's pictures.
 */
export function prefetchPages() {
  if (navigator.connection?.saveData) return () => {}
  const events = ['pointerdown', 'keydown', 'scroll']
  const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 300))
  const run = () => Object.keys(loaders).forEach((path) => prefetchFor(path))
  const stop = () => events.forEach((type) => window.removeEventListener(type, begin))
  function begin() {
    stop()
    idle(run, { timeout: 2000 })
  }
  events.forEach((type) => window.addEventListener(type, begin, { once: true, passive: true }))
  return stop
}
