import { EMAIL, FOOTER, PHONE } from '../content.js'
import { MARK } from '../assets/logoPath.js'
import { Link } from '../router.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <Link to="home" className="footer-logo" aria-label="Maha AI Talent, home">
          <svg viewBox="596 226 856 966" aria-hidden="true" fillRule="evenodd">
            <path d={MARK.ink} />
            <path className="accent" d={MARK.accent} />
          </svg>
          <span>Maha <b>AI</b> Talent</span>
        </Link>
        <p>{FOOTER.text}</p>
        <nav aria-label="Footer">
          <ul>
            {FOOTER.links.map(({ label, to }) => <li key={to}><Link to={to}>{label}</Link></li>)}
          </ul>
        </nav>
        <address>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={`tel:${PHONE.replaceAll(' ', '')}`}>{PHONE}</a>
          <span>{FOOTER.locations}</span>
        </address>
      </div>
    </footer>
  )
}
