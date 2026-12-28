import { ArrowRight } from 'lucide-react'
import { MARK, WORD } from '../assets/logoPath.js'
import { PHOTOS } from '../photos.js'
import { Link } from '../router.jsx'

/** The supplied logo, set sideways for the header. */
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 2610 1000" role="img" aria-label="Maha AI Talent">
      <g transform="translate(-596 -226)" fillRule="evenodd">
        <path d={MARK.ink} />
        <path className="accent" d={MARK.accent} />
      </g>
      <path d="M948 90h10v840h-10z" />
      <g transform="translate(530 -1430) scale(1.25)" fillRule="evenodd">
        <path d={WORD.ink} />
        <path className="accent" d={WORD.accent} />
      </g>
    </svg>
  )
}

export function Button({ to, variant = 'yellow', children, arrow = true, ...props }) {
  const inner = <><span>{children}</span>{arrow && <ArrowRight aria-hidden="true" />}</>
  const className = `btn btn-${variant}`
  return to
    ? <Link to={to} className={className} {...props}>{inner}</Link>
    : <button type="button" className={className} {...props}>{inner}</button>
}

export function EnquiryButtons({ primary = 'yellow' }) {
  return (
    <div className="btn-row">
      <Button variant={primary} to="partner">Partner With Us</Button>
      <Button variant="outline" to="partner/employers">For Indian Employers</Button>
    </div>
  )
}

/** Renders text lines that break as in the design. */
export function Lines({ of }) {
  return of.map((line, i) => (
    <span className="line" key={line}>
      <span>{line}{i < of.length - 1 ? ' ' : ''}</span>
    </span>
  ))
}

export function Heading({ title, text, link }) {
  return (
    <div className="heading">
      <h2><Lines of={[title]} /></h2>
      {text && <p>{text}</p>}
      {link && <TextLink to={link.to}>{link.label}</TextLink>}
    </div>
  )
}

export function TextLink({ to, children }) {
  return <Link to={to} className="text-link">{children}<ArrowRight aria-hidden="true" /></Link>
}

/** A photo at the sharpest size the screen can use, up to 4K. `sizes` is how wide it is shown. */
export function Photo({ name, sizes, ...props }) {
  const photo = PHOTOS[name]
  return <img src={photo.src} srcSet={photo.sizes.join(', ')} sizes={sizes} alt="" decoding="async" {...props} />
}

export function PageHero({ title, text, photo, alt = '', children }) {
  return (
    <section className="page-hero">
      <div className="ph-media">
        <i className="ph-stripe" aria-hidden="true" />
        <div className="ph-photo"><Photo name={photo} alt={alt} sizes="(max-width: 800px) 100vw, 62vw" /></div>
      </div>
      <div className="wrap">
        <div className="ph-copy">
          <h1><Lines of={title} /></h1>
          <p>{text}</p>
          {children}
        </div>
      </div>
    </section>
  )
}
