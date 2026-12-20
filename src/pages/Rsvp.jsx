import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Contacts from '../components/Contacts.jsx'
import Countdown from '../components/Countdown.jsx'
import Illustration from '../components/Illustration.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { wedding } from '../data/wedding.js'
import './Rsvp.css'

/*
 * Answers are posted to a Google Apps Script web app that writes them to a
 * Google Sheet (rsvp-backend/Code.gs). Set VITE_RSVP_ENDPOINT to its URL;
 * setup steps are in rsvp-backend/README.md. Without it, the form only
 * pretends to send, which is handy locally.
 */
const ENDPOINT = import.meta.env.VITE_RSVP_ENDPOINT

const arrivalDates = ['22 January', '23 January', '24 January', '25 January', '26 January', '27 January']
const departureDates = ['25 January', '26 January', '27 January', '28 January', '29 January']
const notSure = 'Not sure yet'
const travelModes = ['Flight', 'Train', 'By road']

// Every 15 minutes, as "6:45 AM", so guests can give their flight or train time.
const times = Array.from({ length: 96 }, (_, index) => {
  const hours = Math.floor(index / 4)
  const minutes = String((index % 4) * 15).padStart(2, '0')
  return `${hours % 12 || 12}:${minutes} ${hours < 12 ? 'AM' : 'PM'}`
})

// Solo and Partner fix the head count; Family asks for it.
const company = [
  { value: 'Solo', guests: 1 },
  { value: 'Partner', guests: 2 },
  { value: 'Family', guests: null },
]

async function sendRsvp(data) {
  if (!ENDPOINT) {
    await new Promise((resolve) => setTimeout(resolve, 700))
    return
  }
  // Apps Script does not answer CORS preflights, so send a simple form post.
  // Give up after a while on a weak signal, so the button never says
  // "Sending…" forever; the guest can then simply try again.
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 25000)
  try {
    await fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data), signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

/** Shows `message` on the field the way the browser shows its own "please fill in" notes. */
function flag(field, message) {
  field.setCustomValidity(message)
  field.reportValidity()
  const clear = () => field.setCustomValidity('')
  field.addEventListener('input', clear, { once: true })
  field.addEventListener('change', clear, { once: true })
}

// "24 January" -> 24, so arrival and departure can be compared.
const dayOf = (value) => (value && value !== notSure ? parseInt(value, 10) : null)

// Each petal gets its own sideways drift and fall time, so they don't move in step.
const petals = Array.from({ length: 14 }, (_, index) => ({
  '--i': index,
  '--drift': `${((index * 5) % 7) - 3}rem`,
  '--fall': `${3.2 + (index % 4) * 0.5}s`,
}))

function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((style, index) => (
        <span key={index} style={style} />
      ))}
    </div>
  )
}

function ThankYou({ name }) {
  return (
    <div className="rsvp-thanks" role="status">
      <Petals />
      <p className="hindi rsvp-thanks__hindi">धन्यवाद</p>
      <h2 className="script rsvp-thanks__title">See you in Jaipur</h2>
      <p className="lead">Thank you, {name}. We can’t wait to celebrate with you.</p>
      <Link to="/celebrations" viewTransition className="button button--ghost">
        See the celebrations
      </Link>
    </div>
  )
}

/** A select with a placeholder and the given options, plus "Not sure yet" for timings. */
function Pick({ name, label, placeholder, options, unsure = true }) {
  return (
    <select name={name} aria-label={label} defaultValue="" required>
      <option value="" disabled>
        {placeholder}
      </option>
      {/* First, so it isn't lost at the end of the 96 times. */}
      {unsure && <option>{notSure}</option>}
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  )
}

/** Date, time and how they travel, side by side. */
function TravelField({ id, label, dates, modeLabel }) {
  return (
    <fieldset className="field">
      <legend>{label}</legend>
      <div className="field-row field-row--travel">
        <Pick name={`${id}Date`} label={`${label}: date`} placeholder="Date" options={dates} />
        <Pick name={`${id}Time`} label={`${label}: time`} placeholder="Time" options={times} />
        <Pick name={`${id}By`} label={`${label}: ${modeLabel}`} placeholder={modeLabel} options={travelModes} unsure={false} />
      </div>
    </fieldset>
  )
}

export default function Rsvp() {
  const [status, setStatus] = useState('idle')
  const [comingWith, setComingWith] = useState('Solo')
  const [sent, setSent] = useState(null)
  // Guards against a double tap sending the same RSVP twice.
  const sending = useRef(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (sending.current) return
    const formElement = event.currentTarget
    const form = new FormData(formElement)

    const digits = form.get('phone').replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 15) {
      flag(formElement.elements.phone, 'Please enter a mobile number with 10 digits, e.g. 98290 12345.')
      return
    }
    const arrives = dayOf(form.get('arrivalDate'))
    const leaves = dayOf(form.get('departureDate'))
    if (arrives && leaves && leaves < arrives) {
      flag(formElement.elements.departureDate, 'Your departure date is before your arrival date.')
      return
    }

    const choice = company.find((item) => item.value === comingWith)
    const data = {
      name: form.get('name').trim(),
      phone: form.get('phone').trim(),
      arrivalDate: form.get('arrivalDate'),
      arrivalTime: form.get('arrivalTime'),
      arrivalBy: form.get('arrivalBy'),
      departureDate: form.get('departureDate'),
      departureTime: form.get('departureTime'),
      departureBy: form.get('departureBy'),
      comingWith,
      guests: String(choice.guests ?? form.get('guests')),
      side: form.get('side'),
      message: form.get('message').trim(),
      submittedAt: new Date().toISOString(),
    }

    sending.current = true
    setStatus('sending')
    try {
      await sendRsvp(data)
      setSent(data)
      setStatus('sent')
      // The thank-you card is much shorter than the form: bring it into view.
      requestAnimationFrame(() => document.querySelector('.rsvp__card')?.scrollIntoView({ block: 'center' }))
    } catch {
      setStatus(navigator.onLine === false ? 'offline' : 'error')
    } finally {
      sending.current = false
    }
  }

  return (
    <>
      <PageHeader
        art="lotus"
        hindi="आपकी उपस्थिति प्रार्थनीय है"
        title="Will you join us?"
        intro={`Please let us know by ${wedding.rsvpBy}, so we can plan your stay and the celebrations.`}
      />

      <section className="rsvp section">
        <div className="rsvp__stage narrow">
          <Illustration name="groom" from="left" className="rsvp__groom" sizes="(min-width: 64rem) 9rem, 4.5rem" />
          <div className="rsvp__card">
            {status === 'sent' ? (
              <ThankYou name={sent.name.split(' ')[0]} />
            ) : (
              <form className="rsvp-form" onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="rsvp-name">Full name</label>
                  <input id="rsvp-name" name="name" autoComplete="name" required />
                </div>

                <div className="field">
                  <label htmlFor="rsvp-phone">Phone number</label>
                  <input id="rsvp-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required />
                </div>

                <TravelField id="arrival" label="Arrival" dates={arrivalDates} modeLabel="Arriving by" />
                <TravelField id="departure" label="Departure" dates={departureDates} modeLabel="Leaving by" />

                <fieldset className="field">
                  <legend>Coming with</legend>
                  <div className="choices">
                    {company.map((item) => (
                      <label key={item.value} className="choice">
                        <input
                          type="radio"
                          name="comingWith"
                          value={item.value}
                          checked={comingWith === item.value}
                          onChange={() => setComingWith(item.value)}
                        />
                        <span>{item.value}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                {comingWith === 'Family' && (
                  <div className="field rsvp-form__more">
                    <label htmlFor="rsvp-guests">How many of you, including you?</label>
                    <select id="rsvp-guests" name="guests" defaultValue="3">
                      {Array.from({ length: wedding.rsvpMaxGuests - 2 }, (_, i) => i + 3).map((count) => (
                        <option key={count}>{count}</option>
                      ))}
                    </select>
                  </div>
                )}

                <fieldset className="field">
                  <legend>You are with</legend>
                  <div className="choices">
                    <label className="choice">
                      <input type="radio" name="side" value="Ladki wale" required />
                      <span>
                        Ladki wale <small className="hindi">लड़की वाले</small>
                      </span>
                    </label>
                    <label className="choice">
                      <input type="radio" name="side" value="Ladke wale" />
                      <span>
                        Ladke wale <small className="hindi">लड़के वाले</small>
                      </span>
                    </label>
                  </div>
                </fieldset>

                <div className="field">
                  <label htmlFor="rsvp-message">
                    Any note for the family <span>optional</span>
                  </label>
                  <textarea id="rsvp-message" name="message" rows="3" />
                </div>

                {status === 'error' && (
                  <p className="rsvp-form__error" role="alert">
                    Something went wrong. Please try again, or call one of the family contacts below.
                  </p>
                )}
                {status === 'offline' && (
                  <p className="rsvp-form__error" role="alert">
                    You seem to be offline. Your answers are still here: tap Send again once you have signal.
                  </p>
                )}

                <button type="submit" className="button rsvp-form__submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send RSVP'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="rsvp-countdown">
        <div className="container rsvp-countdown__inner">
          <p className="eyebrow">Until the baraat arrives</p>
          <Countdown to={wedding.countdownTo} />
        </div>
      </section>

      <Contacts />
    </>
  )
}
