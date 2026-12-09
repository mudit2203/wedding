import { Link, Navigate, useParams } from 'react-router-dom'
import Illustration from '../components/Illustration.jsx'
import Monogram from '../components/Monogram.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { Birds, Shutters } from '../components/Scenery.jsx'
import Reveal from '../components/Reveal.jsx'
import { dressCodes } from '../data/dressCodes.js'
import { sideOrder, sides } from '../data/events.js'
import './Celebrations.css'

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
              {event.venue}
              {event.directions ? (
                <a className="postcard__map" href={event.directions} target="_blank" rel="noreferrer">
                  Directions
                </a>
              ) : (
                <span className="postcard__map postcard__map--soon">Directions coming soon</span>
              )}
            </dd>
          </div>
        </dl>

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
      <nav className="side-chooser container" aria-label="Choose a side">
        {sideOrder.map((key) => (
          <Reveal key={key}>
            <SideCard side={sides[key]} />
          </Reveal>
        ))}
      </nav>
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
