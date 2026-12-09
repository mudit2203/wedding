import { Link, Navigate, useParams } from 'react-router-dom'
import Illustration from '../components/Illustration.jsx'
import Monogram from '../components/Monogram.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { Birds, Shutters } from '../components/Scenery.jsx'
import Reveal from '../components/Reveal.jsx'
import { dressCodes } from '../data/dressCodes.js'
import { coupleArt, sideOrder, sides, venuesFor } from '../data/events.js'
import './Celebrations.css'

const Pin = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
    />
  </svg>
)

/** A clear button to the venue in Google Maps, or a quiet note while the link is to come. */
function DirectionsButton({ venue }) {
  if (!venue.directions) return <p className="directions directions--soon">Directions coming soon</p>
  return (
    <a
      className="directions"
      href={venue.directions}
      target="_blank"
      rel="noreferrer"
      aria-label={`Get directions to ${venue.name} in Google Maps`}
    >
      <Pin />
      Get directions
    </a>
  )
}

/** The days a side meets at a venue, e.g. "23, 24 & 25 January". */
function dayList(side, venue) {
  const numbers = side.days
    .filter((day) => day.events.some((event) => event.venue.id === venue.id))
    .map((day) => parseInt(day.date))
  const last = numbers.pop()
  return `${numbers.length ? `${numbers.join(', ')} & ` : ''}${last} January`
}

/** Every venue this side will visit, each with its address and directions. */
function Venues({ side }) {
  return (
    <section className="side-venues" aria-labelledby="side-venues-title">
      <h2 id="side-venues-title" className="eyebrow side-venues__title">
        Where to find us
      </h2>
      <ul className="side-venues__list">
        {venuesFor(side).map((venue) => (
          <li key={venue.id} className="venue-card">
            <span className="venue-card__pin" aria-hidden="true">
              <Pin />
            </span>
            <div>
              <p className="venue-card__name">{venue.name}</p>
              <p className="venue-card__area">{venue.area}</p>
              <p className="venue-card__when">{dayList(side, venue)}</p>
            </div>
            <DirectionsButton venue={venue} />
          </li>
        ))}
      </ul>
    </section>
  )
}

function Postcard({ event, date }) {
  const dressCode = event.dressCode ? dressCodes[event.dressCode] : null
  return (
    <article
      id={event.id}
      className={`postcard ${event.night ? 'postcard--night' : ''}`}
      style={{ '--sky-top': event.sky[0], '--sky-bottom': event.sky[1] }}
    >
      <div className="postcard__scene" aria-hidden="true">
        <span className="postcard__sun" />
        <span className="postcard__skyline" />
        <span className="postcard__hindi hindi">{event.hindi}</span>
        {!event.night && <Birds />}
        <Shutters />
      </div>

      <div className="postcard__body">
        <div className="postcard__stamp" aria-hidden="true">
          <Monogram />
        </div>
        <div className="postcard__postmark" aria-hidden="true">
          <span>Jaipur</span>
          <span>{date.split(' ').slice(0, 2).join(' ')}</span>
        </div>

        <p className="eyebrow postcard__side">{event.side}</p>
        <h3 className="postcard__name">{event.name}</h3>
        <p className="postcard__about">{event.about}</p>

        <dl className="postcard__details">
          <div>
            <dt className="eyebrow">When</dt>
            <dd>{event.time}</dd>
          </div>
          <div>
            <dt className="eyebrow">Where</dt>
            <dd>
              <strong className="postcard__venue">{event.venue.name}</strong>
              <span className="postcard__area">{event.venue.area}</span>
            </dd>
          </div>
        </dl>

        <DirectionsButton venue={event.venue} />

        {dressCode && (
          <Link to={`/dress-code#${event.dressCode}`} viewTransition className="postcard__dress">
            <span className="postcard__swatches" aria-hidden="true">
              {dressCode.colours.slice(0, 4).map((colour) => (
                <i key={colour.name} style={{ background: colour.hex }} />
              ))}
            </span>
            Dress code · {dressCode.theme}
          </Link>
        )}
      </div>
    </article>
  )
}

/*
 * With `coupleArt` set, the chooser is one picture of the couple, divided down
 * the middle at `coupleArt.split`: tap the groom for his side, the bride for
 * hers. They stand close (her dupatta crosses behind him), so the picture is
 * kept whole and the side not being pointed at softly fades.
 */
function CoupleChooser() {
  return (
    <nav className="couple-chooser container" aria-label="Choose a side" style={{ '--split': coupleArt.split }}>
      <div className="couple-chooser__frame">
        <img src={coupleArt.src} alt="" width={coupleArt.width} height={coupleArt.height} decoding="async" />
        {sideOrder.map((key) => (
          <Link
            key={key}
            to={`/celebrations/${key}`}
            viewTransition
            className={`couple-chooser__half couple-chooser__half--${key}`}
            data-side={key}
            tabIndex={-1}
            aria-hidden="true"
          />
        ))}
      </div>
      {sideOrder.map((key) => {
        const side = sides[key]
        return (
          <Link
            key={key}
            to={`/celebrations/${key}`}
            viewTransition
            className={`side-card__text couple-chooser__label couple-chooser__label--${key}`}
            data-side={key}
          >
            <span className="hindi side-card__hindi">{side.hindi}</span>
            <span className="side-card__name">{side.name}</span>
            <span className="eyebrow side-card__meta">
              <span>{side.family}</span>
              <span>{side.dates}</span>
            </span>
            <span className="side-card__cta">See the celebrations</span>
          </Link>
        )
      })}
    </nav>
  )
}

/** One side's panel in the chooser: the figure standing in a palace arch. */
function SideCard({ side, compact = false }) {
  return (
    <Link
      to={`/celebrations/${side.id}`}
      viewTransition
      className={`side-card side-card--${side.id} ${compact ? 'side-card--compact' : ''}`}
    >
      <span className="side-card__arch">
        <Illustration
          name={side.figure}
          className="side-card__figure"
          sizes={compact ? '5rem' : '(min-width: 52rem) 16rem, 40vw'}
        />
      </span>
      <span className="side-card__text">
        <span className="hindi side-card__hindi">{side.hindi}</span>
        <span className="side-card__name">{side.name}</span>
        {!compact && (
          <span className="eyebrow side-card__meta">
            <span>{side.family}</span>
            <span>{side.dates}</span>
          </span>
        )}
        <span className="side-card__cta">{compact ? 'Switch side' : 'See the celebrations'}</span>
      </span>
    </Link>
  )
}

function Chooser() {
  return (
    <>
      <PageHeader
        art="matka"
        hindi="उत्सव"
        title="The Celebrations"
        intro="Five days of rituals, music and colour. Choose your side to see your celebrations."
      />
      {coupleArt ? (
        <CoupleChooser />
      ) : (
        <nav className="side-chooser container" aria-label="Choose a side">
          {sideOrder.map((key) => (
            <Reveal key={key}>
              <SideCard side={sides[key]} />
            </Reveal>
          ))}
        </nav>
      )}
    </>
  )
}

export default function Celebrations() {
  const { side: sideId } = useParams()
  if (!sideId) return <Chooser />

  const side = sides[sideId]
  if (!side) return <Navigate to="/celebrations" replace />
  const other = sides[sideOrder.find((key) => key !== sideId)]

  return (
    <>
      <PageHeader art="matka" hindi={side.hindi} title={side.name} intro={`${side.family}, ${side.dates} 2027.`}>
        <nav className="day-links" aria-label="Days">
          {side.days.map((day, index) => (
            <a key={day.id} href={`#${day.id}`} className="day-links__item">
              <span className="eyebrow">Day {index + 1}</span>
              <span>{day.date.replace(' 2027', '')}</span>
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="celebrations container">
        <Venues side={side} />

        {side.days.map((day, index) => (
          <section key={day.id} id={day.id} className="day" aria-labelledby={`${day.id}-title`}>
            <Reveal as="header" className="day__header">
              <p className="day__number">0{index + 1}</p>
              <div>
                <p className="hindi day__hindi">{day.dateHindi}</p>
                <h2 id={`${day.id}-title`} className="day__title">
                  {day.weekday}, {day.date}
                </h2>
              </div>
              {day.art && <Illustration name={day.art} motion="bob" className="day__art" sizes="(min-width: 52rem) 11rem, 7rem" />}
            </Reveal>
            <div className="day__events">
              {day.events.map((event) => (
                <Reveal key={event.id}>
                  <Postcard event={event} date={day.date} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <aside className="side-switch">
          <p className="eyebrow">Also celebrating</p>
          <SideCard side={other} compact />
        </aside>
      </div>
    </>
  )
}
