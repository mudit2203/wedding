import { Suspense, useEffect } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Nav from './components/Nav.jsx'
import Opening from './components/Opening.jsx'
import PageError from './components/PageError.jsx'
import SoundToggle from './components/SoundToggle.jsx'
import { SoundProvider } from './context/SoundContext.jsx'
import { usePauseOffscreen } from './hooks/usePauseOffscreen.js'
import { useWarmPictures } from './hooks/useWarmPictures.js'
import Home from './pages/Home.jsx'
import { pages, prefetchFor, prefetchPages } from './routes.js'

const { Story, Couple, Celebrations, Venue, Contact, Rsvp, NotFound } = pages

/**
 * On a new page, start at the top, or at the #section in the link. Pages load
 * lazily, so wait a moment for the section to appear before giving up.
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    let frame
    const started = performance.now()
    const find = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) target.scrollIntoView()
      else if (performance.now() - started < 2000) frame = requestAnimationFrame(find)
    }
    find()
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}

/**
 * Loads every page's code in the background once the guest starts using the
 * site, and the page behind a link the moment a finger or pointer reaches for it.
 */
function usePrefetch() {
  useEffect(() => {
    const cancel = prefetchPages()
    const reach = (event) => {
      const link = event.target.closest?.('a[href^="/"]')
      if (link) prefetchFor(new URL(link.href).pathname, true)
    }
    const events = ['pointerover', 'touchstart', 'focusin']
    events.forEach((type) => document.addEventListener(type, reach, { passive: true }))
    return () => {
      cancel()
      events.forEach((type) => document.removeEventListener(type, reach))
    }
  }, [])
}

function Layout() {
  const { pathname } = useLocation()
  usePauseOffscreen()
  usePrefetch()
  useWarmPictures()

  return (
    <>
      <ScrollToTop />
      <Opening />
      <Nav />
      <main>
        <PageError page={pathname}>
          <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
            <Outlet />
          </Suspense>
        </PageError>
      </main>
      <SoundToggle className="sound--floating" />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <SoundProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="story" element={<Story />} />
          <Route path="couple" element={<Couple />} />
          <Route path="celebrations" element={<Celebrations />} />
          <Route path="celebrations/:side" element={<Celebrations />} />
          {/* The Wardrobe Guide page was removed; old links land on Celebrations. */}
          <Route path="wardrobe-guide" element={<Navigate to="/celebrations" replace />} />
          <Route path="dress-code" element={<Navigate to="/celebrations" replace />} />
          <Route path="venue" element={<Venue />} />
          <Route path="contact" element={<Contact />} />
          <Route path="moments" element={<Navigate to="/contact" replace />} />
          <Route path="rsvp" element={<Rsvp />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </SoundProvider>
  )
}
