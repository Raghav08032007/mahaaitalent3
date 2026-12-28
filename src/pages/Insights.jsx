import { useState } from 'react'
import { ARTICLES, TOPICS } from '../articles.js'
import { Link } from '../router.jsx'
import { ArticleCards, Facts } from '../components/Sections.jsx'
import LeadForm from '../components/LeadForm.jsx'
import { Heading, Lines, PageHero, Photo } from '../components/ui.jsx'

const FACTS = [
  { icon: 'target', title: 'Industry-Relevant Insights', text: 'Practical ideas you can apply' },
  { icon: 'bars', title: 'Market Intelligence', text: 'Hiring trends and talent movement' },
  { icon: 'team', title: 'Agency-Focused Perspective', text: 'Insights for better client delivery' },
]

export default function Insights() {
  const [topic, setTopic] = useState(null)
  const [first, ...rest] = ARTICLES
  const shown = topic ? ARTICLES.filter((a) => a.topic === topic) : rest

  return (
    <>
      <PageHero
        title={['Perspectives on', 'Talent, Hiring and', 'the Recruitment Market']}
        text="Practical insights, market views and ideas for recruitment agency professionals to win more mandates, deliver faster and stay ahead."
        photo="n_desk" alt="A desk with a laptop and mug overlooking Marina Bay"
      />

      <section className="sec wrap">
        <Heading title="Our Insights Focus Areas" text="Choose an area to see its articles." />
        <ul className="topics chips">
          {TOPICS.map(({ name, photo }) => (
            <li key={name}>
              <button type="button" className="topic" aria-pressed={topic === name} onClick={() => setTopic(topic === name ? null : name)}>
                <Photo name={photo} sizes="(max-width: 800px) 100vw, 260px" />
                <span>{name}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec wrap">
        <Heading title={topic ?? 'Latest Insights'} text={topic ? undefined : 'Thought leadership for recruitment agencies.'} />
        {!topic && (
          <Link to={`insights/${first.slug}`} className="featured">
            <Photo name={first.photo} sizes="(max-width: 800px) 100vw, 640px" alt="Wooden blocks stacked under one labelled Talent Mapping" />
            <div>
              <span className="tag">{first.topic}</span>
              <h3>{first.title}</h3>
              <p>{first.summary}</p>
              <span className="more">Read Article</span>
            </div>
          </Link>
        )}
        <ArticleCards key={topic} articles={shown} />
      </section>

      <section className="band-wrap sec-band">
        <div className="band subscribe">
          <div>
            <h2><Lines of={['Stay Informed.', 'Stay Ahead.']} /></h2>
            <p>Get practical insights on talent intelligence, recruitment strategy, market trends and hiring innovation, curated for recruitment agency professionals.</p>
          </div>
          <div>
            <LeadForm
              form="Subscribe to Insights" button="Subscribe to Insights"
              fields={[{ name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', wide: true }]}
            />
          </div>
        </div>
      </section>

      <section className="sec wrap"><Facts items={FACTS} /></section>
    </>
  )
}
