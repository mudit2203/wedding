import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Rickshaw } from '../components/Scenery.jsx'
import Reveal from '../components/Reveal.jsx'
import { placeholder } from '../components/placeholder.js'
import previews from '../data/placeholders/venue.js'
import { comforts, explore, faqs, gettingThere, venuePhotos, weather } from '../data/travel.js'
import { wedding } from '../data/wedding.js'
import './Venue.css'

/* Small line icons for the Good to know cards. */
const comfortIcons = {
  weather: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  ev: (
    <>
      <path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3" />
      <path d="M11 7l-2.5 4h3L9 15" />
    </>
  ),
  iron: <path d="M3 18h18v-2a7 7 0 0 0-7-7H8a3 3 0 0 0-3 3M9 9V6h8" />,
  chai: (
    <>
      <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zM17 11h2a2 2 0 0 1 0 4h-2" />
      <path d="M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3" />
    </>
  ),
}

function ComfortIcon({ name }) {
  return (
    <svg className="comfort-icon" viewBox="0 0 24 24" aria-hidden="true">
      {comfortIcons[name]}
    </svg>
  )
}

function venueSources(photo) {
  const small = `/images/venue/${photo.file}-640.webp`
  const large = `/images/venue/${photo.file}-1280.webp`
  return { src: photo.maxWidth > 640 ? large : small, srcSet: `${small} 640w, ${large} ${photo.maxWidth}w` }
}

const FRONT_SIZES = '(min-width: 60rem) 60vw, 100vw'

// The first picture a guest sees here, loaded early when they reach for a link to this page (see src/routes.js).
// eslint-disable-next-line react/only-export-components
export const lead = [{ srcSet: venueSources(venuePhotos[0]).srcSet, sizes: FRONT_SIZES }]

function VenuePhoto({ photo, ratio, className = '', sizes, priority = false }) {
  const { src, srcSet } = venueSources(photo)
  return (
    <div className={`venue-photo ${className}`} style={{ aspectRatio: ratio ?? photo.ratio, ...placeholder(previews[photo.file]) }}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </div>
  )
}

/** The Google map loads only when asked for, so the page stays light. */
function MapEmbed() {
  const [show, setShow] = useState(false)
  const query = encodeURIComponent(wedding.venue.mapQuery)

  if (show) {
    return (
      <iframe
        className="venue-map__frame"
        title={`Map of ${wedding.venue.name}`}
        src={`https://www.google.com/maps?q=${query}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    )
  }

  return (
    <button type="button" className="venue-map__placeholder" onClick={() => setShow(true)}>
      <span className="eyebrow">Show the map</span>
      <span className="muted">Loads Google Maps</span>
    </button>
  )
}

export default function Venue() {
  const [front, evening, grounds] = venuePhotos
  const { venue } = wedding

  return (
    <>
      <PageHeader
        art="lotus"
        hindi="विवाह स्थल"
        title="Venue & Travel"
        intro={`${venue.name}, ${venue.address}. Our home for the celebrations on ${venue.dates}.`}
      />

      <section className="venue-hero container">
        <Reveal className="venue-hero__main">
          <VenuePhoto photo={front} ratio="10 / 11" sizes={FRONT_SIZES} className="venue-photo--arch" priority />
        </Reveal>
        <div className="venue-hero__side">
          <Reveal delay={120}>
            <VenuePhoto photo={evening} sizes="(min-width: 60rem) 30vw, 100vw" />
          </Reveal>
          <Reveal delay={240}>
            <VenuePhoto photo={grounds} sizes="(min-width: 60rem) 30vw, 100vw" />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container venue-where">
          <Reveal className="venue-where__text">
            <p className="hindi venue-where__hindi">रूप गढ़ पैलेस</p>
            <h2>{venue.name}</h2>
            <p className="venue-where__address">{venue.address}</p>
            <p className="lead">
              A white palace with terraces, lawns and an open-air amphitheatre, on the edge of Jaipur. The Mamayro Maan,
              Tilak, Sangeet, Marigold Muse (Haldi) and the wedding itself all take place here.
            </p>
            <div className="venue-where__actions">
              <a className="button" href={venue.directionsUrl} target="_blank" rel="noreferrer">
                Get directions
              </a>
              <Link to="/celebrations" viewTransition className="button button--ghost">
                See the schedule
              </Link>
            </div>
          </Reveal>
          <Reveal className="venue-map" delay={120}>
            <MapEmbed />
          </Reveal>
        </div>
      </section>

      <section className="section venue-travel">
        <div className="container">
          <Reveal as="header" className="venue-heading">
            <p className="hindi">यात्रा</p>
            <h2>Getting to Jaipur</h2>
          </Reveal>
          <Rickshaw className="venue-travel__road" />
          <div className="venue-travel__grid">
            {gettingThere.map((item, index) => (
              <Reveal key={item.title} className="venue-card" delay={index * 100}>
                <p className="eyebrow">{item.title}</p>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal as="header" className="venue-heading">
            <p className="hindi">गुलाबी नगरी</p>
            <h2>While you are in the Pink City</h2>
          </Reveal>
          <ul className="venue-explore">
            {explore.map((place, index) => (
              <Reveal as="li" key={place.name} className="venue-explore__item" delay={(index % 3) * 100}>
                <span className="eyebrow">{place.kind}</span>
                <h3>{place.name}</h3>
                <p className="muted">{place.note}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section venue-faq">
        <div className="narrow">
          <Reveal as="header" className="venue-heading">
            <p className="hindi">प्रश्न</p>
            <h2>Good to know</h2>
          </Reveal>
          <div className="venue-good">
            <Reveal className="venue-card venue-card--weather">
              <p className="eyebrow">
                <ComfortIcon name="weather" /> Weather
              </p>
              <p className="venue-weather">
                <span>
                  {weather.day}
                  <small>day</small>
                </span>
                <span>
                  {weather.night}
                  <small>night</small>
                </span>
              </p>
              <p>{weather.note}</p>
            </Reveal>
            {comforts.map((item, index) => (
              <Reveal key={item.title} className="venue-card" delay={(index + 1) * 100}>
                <p className="eyebrow">
                  <ComfortIcon name={item.icon} /> {item.title}
                </p>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="faq">
            {faqs.map((faq) => (
              <details key={faq.question} className="faq__item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

    </>
  )
}
