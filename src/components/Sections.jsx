import { ABOUT, CTA, FOUNDER, INDUSTRIES, INSIGHTS, MODEL, PARTNERSHIPS, SERVICES, SPECIALISATIONS, STEPS, WHY } from '../content.js'
import { useTheme } from '../theme.js'
import { Link } from '../router.jsx'
import Icon3D from '../three/Icon3D.jsx'
import Charts3D from '../three/Charts3D.jsx'
import { Button, EnquiryButtons, Heading, Lines, Photo } from './ui.jsx'

export function Specialisations() {
  return (
    <section className="spec wrap">
      <div className="intro">
        <i className="bar" aria-hidden="true" />
        <h2>{SPECIALISATIONS.title}</h2>
        <p>{SPECIALISATIONS.text}</p>
      </div>
      <ul className="doors">
        {SPECIALISATIONS.items.map(({ icon, title, text }) => (
          <li key={title} data-icon-group>
            <div className="door">
              <Icon3D name={icon} />
              <h3>{title}</h3>
              <p><Lines of={text} /></p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function SlantedPhoto({ className, photo, alt, children }) {
  return (
    <div className={`slant ${className}`}>
      <div className="slant-box">
        <div className="slant-photo">
          <div className="slant-zoom">
            <div className="slant-fit">
              <Photo name={photo} alt={alt} sizes="(max-width: 800px) 110vw, 900px" />
              {children}
            </div>
          </div>
        </div>
        <i className="slant-stripe" aria-hidden="true" />
      </div>
    </div>
  )
}

export function Services() {
  return (
    <section className="strip services">
      <SlantedPhoto className="slant-woman" photo="woman" alt="A recruiter smiling as she works on her laptop" />
      <div className="strip-copy">
        <h2>{SERVICES.title}</h2>
        <p>{SERVICES.text}</p>
        <ul className="chips chips-4">
          {SERVICES.items.map((lines) => (
            <li key={lines[0]}><div className="chip"><span><Lines of={lines} /></span></div></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function PartnershipModel() {
  return (
    <section className="model wrap">
      <div className="intro">
        <h2><Lines of={MODEL.title} /></h2>
        <p>{MODEL.text}</p>
      </div>
      <ul className="doors">
        {MODEL.items.map(({ icon, label }) => (
          <li key={icon} data-icon-group>
            <div className="door">
              <Icon3D name={icon} />
              <h3><Lines of={label} /></h3>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Insights() {
  const theme = useTheme()
  return (
    <section className="strip insights">
      <SlantedPhoto className="slant-laptop" photo={theme === 'pink' ? 'laptop-pink' : 'laptop'} alt="A laptop showing hiring charts">
        <Charts3D />
      </SlantedPhoto>
      <div className="strip-copy">
        <h2>{INSIGHTS.title}</h2>
        <p>{INSIGHTS.text}</p>
        <ul className="chips chips-3">
          {INSIGHTS.items.map((label) => (
            <li key={label}><div className="chip"><span>{label}</span></div></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section className="band-wrap">
      <div className="band about">
        <h2><Lines of={ABOUT.title} /></h2>
        <div className="about-text">
          <p>{ABOUT.text}</p>
          <p>
            With <strong>10+ years</strong> of recruitment and talent acquisition experience, <strong>Mahadevan</strong> brings
            specialist expertise across Technology, Supply Chain and Executive Search.
          </p>
        </div>
      </div>
    </section>
  )
}

export function Why() {
  return (
    <section className="why wrap">
      <div className="intro">
        <h2><Lines of={WHY.title} /></h2>
        <p>{WHY.text}</p>
      </div>
      <ul className="doors">
        {WHY.items.map(({ icon, label }) => (
          <li key={icon} data-icon-group>
            <div className="door">
              <Icon3D name={icon} />
              <h3><Lines of={label} /></h3>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Cta() {
  return (
    <section className="band-wrap">
      <div className="band cta">
        <div className="cta-photo"><Photo name="sg" sizes="(max-width: 800px) 100vw, 520px" alt="Marina Bay, Singapore, at sunset" /></div>
        <div className="cta-copy">
          <h2><Lines of={CTA.title} /></h2>
          <p>{CTA.text}</p>
        </div>
        <EnquiryButtons primary="black" />
      </div>
    </section>
  )
}

export function Steps() {
  return (
    <section className="sec wrap">
      <Heading title={STEPS.title} text={STEPS.text} />
      <ol className="steps">
        {STEPS.items.map(({ title, text }) => (
          <li key={title}><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ol>
    </section>
  )
}

export function Industries({ title = INDUSTRIES.title, text = INDUSTRIES.text }) {
  return (
    <section className="sec wrap">
      <Heading title={title} text={text} />
      <ul className="cards">
        {INDUSTRIES.items.map(({ photo, icon, title, roles }) => (
          <li key={icon} data-icon-group>
            <article className="card">
              <div className="card-photo"><Photo name={photo} sizes="(max-width: 800px) 100vw, 400px" loading="lazy" /></div>
              <div className="card-head">
                <Icon3D name={icon} />
                <h3><Lines of={title} /></h3>
              </div>
              <p><strong>Role examples:</strong> {roles}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Partnerships() {
  return (
    <section className="sec wrap">
      <Heading title={PARTNERSHIPS.title} text={PARTNERSHIPS.text} />
      <ul className="mosaic">
        {PARTNERSHIPS.items.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
      </ul>
    </section>
  )
}

export function Founder() {
  return (
    <section className="sec wrap founder">
      <div className="founder-copy">
        <h2><Lines of={[FOUNDER.title]} /></h2>
        <p className="big">I’m <strong>Mahadevan</strong>, {FOUNDER.text}</p>
        <p>{FOUNDER.more}</p>
        <Button to="about">More about us</Button>
      </div>
      <Facts items={FOUNDER.facts} />
    </section>
  )
}

export function Facts({ items }) {
  return (
    <ul className="facts">
      {items.map(({ icon, title, text }) => (
        <li key={title} data-icon-group>
          <Icon3D name={icon} />
          <div><h3>{title}</h3><p>{text}</p></div>
        </li>
      ))}
    </ul>
  )
}

export function ArticleCards({ articles }) {
  return (
    <ul className="cards articles">
      {articles.map((a) => (
        <li key={a.slug}>
          <Link to={`insights/${a.slug}`} className="card">
            <div className="card-photo"><Photo name={a.photo} sizes="(max-width: 800px) 100vw, 520px" loading="lazy" /></div>
            <div className="card-text">
              <span className="tag">{a.topic}</span>
              <h3>{a.title}</h3>
              <p>{a.summary}</p>
              <span className="more">Read Article</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function PageCta({ title, text, button, to = 'partner' }) {
  return (
    <section className="page-cta">
      <div className="wrap">
        <h2><Lines of={title} /></h2>
        <p>{text}</p>
        <Button to={to}>{button}</Button>
      </div>
    </section>
  )
}
