import { SERVICES_PAGE as S } from '../content.js'
import Icon3D from '../three/Icon3D.jsx'
import { Industries, PageCta, PartnershipModel } from '../components/Sections.jsx'
import { Heading, PageHero } from '../components/ui.jsx'

export default function Services() {
  return (
    <>
      <PageHero title={S.title} text={S.text} photo="n_bay" alt="Marina Bay, Singapore, at dusk" />

      <section className="sec wrap">
        <Heading title="Our Service Offerings" />
        <ul className="offers">
          {S.offerings.map(({ icon, title, text, includes }) => (
            <li className="offer" key={title} data-icon-group>
              <div className="offer-head"><Icon3D name={icon} /><h3>{title}</h3></div>
              <div className="offer-body">
                <p>{text}</p>
                <ul>{includes.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Industries />
      <div className="gap" />
      <PartnershipModel />

      <section className="sec wrap">
        <Heading title="Why Partner With Maha AI Talent" />
        <ul className="why-row">{S.why.map((w) => <li key={w}>{w}</li>)}</ul>
      </section>

      <PageCta {...S.cta} />
    </>
  )
}
