import { Link } from 'react-router-dom'
import { instagram, navLinks, wedding } from '../data/wedding.js'
import InstagramIcon from './InstagramIcon.jsx'
import LineArt from './LineArt.jsx'
import Monogram from './Monogram.jsx'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <LineArt name="lotus" className="footer__lotus" />
        <div className="footer__seal">
          <Monogram className="footer__monogram" />
        </div>
        <p className="footer__names script">
          {wedding.bride} &amp; {wedding.groom}
        </p>
        <p className="eyebrow footer__meta">
          <span>{wedding.dateLabel}</span>
          <a
            href={wedding.venue.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="footer__venue"
            aria-label={`${wedding.venue.name}, ${wedding.venue.address} (opens in Google Maps)`}
          >
            {wedding.venue.name}, {wedding.venue.address}
          </a>
        </p>
        <nav className="footer__links" aria-label="Footer">
          <Link to="/" viewTransition>
            Home
          </Link>
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} viewTransition>
              {link.label}
            </Link>
          ))}
          <Link to="/rsvp" viewTransition>
            RSVP
          </Link>
        </nav>
        <a href={instagram.url} target="_blank" rel="noreferrer" className="footer__instagram">
          <InstagramIcon />
          <span>{instagram.handle}</span>
        </a>
        <p className="footer__hashtag">{wedding.hashtag}</p>
      </div>
    </footer>
  )
}
