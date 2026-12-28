import { ABOUT, ABOUT_PAGE as A, FOUNDER } from '../content.js'
import Icon3D from '../three/Icon3D.jsx'
import { PageCta } from '../components/Sections.jsx'
import { Lines, PageHero } from '../components/ui.jsx'

export default function About() {
  return (
    <>
      <PageHero title={A.title} text={A.text} photo="n_meet" alt="A recruiter in discussion with two clients" />

      <section className="sec wrap two">
        <h2><Lines of={['About', 'Maha AI Talent']} /></h2>
        <div className="prose">
          <p className="big">
            Maha AI Talent is an independent recruitment and talent intelligence consultancy, led by <strong>Mahadevan</strong>, with{' '}
            <strong>10+ years</strong> of experience in Talent Acquisition and Executive Search.
          </p>
          <p>
            We partner with recruitment agencies to provide specialist talent sourcing, market intelligence and flexible recruitment
            delivery, helping them scale capability, access wider talent markets and deliver better hiring outcomes for their clients.
          </p>
          <p>{ABOUT.text}</p>
        </div>
      </section>

      <section className="band-wrap sec-band">
        <div className="band lead-band">
          <h2>{A.lead}</h2>
          <p>
            Every engagement is personally led by <strong>Mahadevan</strong>, combining hands-on recruitment expertise, market knowledge
            and AI-enabled talent intelligence to support your delivery goals.
          </p>
        </div>
      </section>

      <section className="sec wrap">
        <ul className="mosaic mosaic-4">
          {A.pillars.map(({ icon, title, text }) => (
            <li key={title} data-icon-group><Icon3D name={icon} /><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </section>

      <section className="sec wrap two">
        <h2><Lines of={[FOUNDER.title]} /></h2>
        <div className="prose">
          <p className="big">I’m <strong>Mahadevan</strong>, {FOUNDER.text}</p>
          <p>{FOUNDER.more}</p>
        </div>
      </section>

      <section className="sec wrap split">
        <div>
          <h2><Lines of={['Our Approach']} /></h2>
          <p>{A.approach}</p>
        </div>
        <div>
          <h2><Lines of={['Our Focus']} /></h2>
          <ul className="chips chips-wrap">
            {A.focus.map((f) => <li key={f}><div className="chip"><span>{f}</span></div></li>)}
          </ul>
        </div>
      </section>

      <PageCta {...A.cta} />
    </>
  )
}
