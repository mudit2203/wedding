import { Link } from 'react-router-dom'
import Countdown from '../components/Countdown.jsx'
import InlineVideo from '../components/InlineVideo.jsx'
import Garland from '../components/Garland.jsx'
import Hero from '../components/Hero.jsx'
import LineArt from '../components/LineArt.jsx'
import { Divider } from '../components/Ornaments.jsx'
import Reveal from '../components/Reveal.jsx'
import { Rickshaw, Unroll } from '../components/Scenery.jsx'
import previews from '../data/placeholders/celebrations.js'
import { wedding } from '../data/wedding.js'
import './Home.css'

const explore = [
  {
    to: '/story',
    hindi: 'हमारी कहानी',
    title: 'Our Story',
    text: 'From the same school corridors to forever.',
    image: '/images/photos/bougainvillea-bench-480.webp',
    focus: '50% 92%',
  },
  {
    to: '/celebrations',
    hindi: 'उत्सव',
    title: 'Celebrations',
    text: 'Five days of rituals, music and colour, for both families.',
    image: '/images/celebrations/couple-arch-640.webp',
    srcSet: '/images/celebrations/couple-arch-640.webp 640w, /images/celebrations/couple-arch-960.webp 960w',
    preview: previews['couple-arch'],
  },
  {
    to: '/venue',
    hindi: 'विवाह स्थल',
    title: 'Venue & Travel',
    text: 'Roop Garh Palace, and getting to Jaipur.',
    image: '/images/venue/palace-front-640.webp',
  },
]

function Invitation() {
  const { invocation, invitation, families } = wedding
  return (
    <section className="invitation section">
      <div className="narrow invitation__inner">
        <Reveal className="invitation__deity">
          <img src="/images/blessing/govind-dev-ji-320.webp" alt="Shri Govind Dev Ji" loading="lazy" width="320" height="400" />
        </Reveal>
        <Reveal>
          <p className="hindi invitation__hindi">{invocation.blessingHindi}</p>
          <p className="eyebrow">{invocation.blessing}</p>
        </Reveal>
        <Divider />
        <Unroll>
          <div className="invitation__cloth">
            <p className="hindi invitation__hindi">{invitation.hindi}</p>
            <p className="lead">{invitation.english}</p>

            <div className="invitation__couple">
              <div className="invitation__person">
                <h2 className="script">{wedding.bride}</h2>
                <p className="hindi">{families.bride.hindi}</p>
                <Parents family={families.bride} />
              </div>
              <p className="invitation__amp script" aria-hidden="true">
                &amp;
              </p>
              <div className="invitation__person">
                <h2 className="script">{wedding.groom}</h2>
                <p className="hindi">{families.groom.hindi}</p>
                <Parents family={families.groom} />
              </div>
            </div>

            <div className="invitation__when">
              <p className="eyebrow">{wedding.dateLabel}</p>
              <p className="invitation__venue">{wedding.venue.name}</p>
              <p className="invitation__address">{wedding.venue.address}</p>
              <p className="muted">Celebrations from {wedding.celebrationDates}</p>
            </div>
          </div>
        </Unroll>
      </div>
      {/* Marigold, brass and terracotta, standing on the edge of the green band below. Still, by request. */}
      <img
        className="invitation__decor"
        src="/images/decor/marigold-brass-300.webp"
        srcSet="/images/decor/marigold-brass-300.webp 300w, /images/decor/marigold-brass-600.webp 600w"
        sizes="(min-width: 56rem) 18rem, 8rem"
        alt=""
        width="300"
        height="557"
        loading="lazy"
        decoding="async"
      />
    </section>
  )
}

function CountdownBand() {
  return (
    <section className="countdown-band" aria-labelledby="countdown-title">
      <div className="container countdown-band__inner">
        <p className="hindi countdown-band__hindi">शुभ दिन आने में</p>
        <h2 id="countdown-title" className="eyebrow countdown-band__title">
          Until we celebrate
        </h2>
        <Countdown to={wedding.countdownTo} tone="dark" />
        <Link to="/rsvp" viewTransition className="button button--light">
          Will you join us? RSVP
        </Link>
      </div>
      <LineArt name="jaipur" className="countdown-band__skyline" />
      <Rickshaw tone="light" className="countdown-band__road" />
    </section>
  )
}

function Families() {
  return (
    <section className="families section">
      <LineArt name="rajnigandha" className="families__stem families__stem--left" />
      <LineArt name="rajnigandha" className="families__stem families__stem--right" />
      <div className="container families__inner">
        <Reveal className="families__text">
          <p className="hindi families__hindi">दो परिवार, एक उत्सव</p>
          <h2 className="families__title">Hers, his and now theirs</h2>
          <p className="lead">
            Two families who have already started to feel like one. We can’t wait for you to meet everyone in Jaipur.
          </p>
        </Reveal>
        <Reveal delay={150}>
          <InlineVideo
            src="/video/families.mp4"
            poster="/video/families-poster.webp"
            label="A short video introducing both families"
          />
        </Reveal>
      </div>
    </section>
  )
}

function Explore() {
  return (
    <section className="explore section">
      <Garland />
      <div className="container">
        <Reveal as="header" className="explore__header">
          <LineArt name="matka" className="explore__matka explore__matka--left" />
          <LineArt name="matka" className="explore__matka explore__matka--right" />
          <p className="hindi">आइए, जानिए</p>
          <h2>Everything you need to know</h2>
        </Reveal>
        <ul className="explore__grid">
          {explore.map((item, index) => (
            <Reveal as="li" key={item.to} delay={index * 100}>
              <Link to={item.to} viewTransition className="explore__card">
                <div
                  className="explore__image"
                  style={item.preview ? { backgroundImage: `url(${item.preview})` } : undefined}
                >
                  <img
                    src={item.image}
                    srcSet={item.srcSet}
                    sizes={item.srcSet ? '(min-width: 60rem) 30vw, 90vw' : undefined}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: item.focus }}
                  />
                </div>
                <p className="hindi explore__hindi">{item.hindi}</p>
                <h3>{item.title}</h3>
                <p className="muted">{item.text}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** "Daughter of" / "Son of", then one parent per line, each honorific kept with its name. */
function Parents({ family }) {
  const [mother, father] = family.parents.map((name) => name.replace(' ', '\u00a0'))
  return (
    <p className="eyebrow invitation__parents">
      <span>{family.relation}</span>
      <span>{mother}</span>
      <span>&amp;&nbsp;{father}</span>
    </p>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Invitation />
      <CountdownBand />
      <Families />
      <Explore />
    </>
  )
}
