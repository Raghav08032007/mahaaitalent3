import { ARTICLES } from '../articles.js'
import Hero from '../components/Hero.jsx'
import {
  About, ArticleCards, Cta, Founder, Industries, Insights, PartnershipModel, Partnerships, Services, Specialisations, Steps, Why,
} from '../components/Sections.jsx'
import { Heading } from '../components/ui.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Specialisations />
      <Services />
      <PartnershipModel />
      <Steps />
      <Industries />
      <div className="gap" />
      <Insights />
      <Partnerships />
      <div className="gap" />
      <About />
      <Why />
      <Founder />
      <section className="sec wrap">
        <Heading title="Latest Insights" text="Thought leadership for recruitment agencies." link={{ to: 'insights', label: 'All insights' }} />
        <ArticleCards articles={ARTICLES.slice(0, 3)} />
      </section>
      <div className="gap" />
      <Cta />
    </>
  )
}
