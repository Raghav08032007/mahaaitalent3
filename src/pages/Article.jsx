import { ARTICLES } from '../articles.js'
import { ArticleCards, PageCta } from '../components/Sections.jsx'
import { Heading, Photo, TextLink } from '../components/ui.jsx'

export default function Article({ article }) {
  const more = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3)
  return (
    <>
      <article className="article wrap">
        <header>
          <TextLink to="insights">All insights</TextLink>
          <h1>{article.title}</h1>
          <p className="big">{article.summary}</p>
          <span className="tag">{article.topic}</span>
        </header>
        <Photo name={article.photo} sizes="(max-width: 1200px) 100vw, 1140px" />
        <div className="article-body">
          {article.body.map(([heading, text]) => (
            <section key={heading}><h2>{heading}</h2><p>{text}</p></section>
          ))}
        </div>
      </article>
      <section className="sec wrap">
        <Heading title="More insights" />
        <ArticleCards articles={more} />
      </section>
      <PageCta title={['Let’s Discuss Your', 'Talent Requirements']} text="Partner with Maha AI Talent for reliable, expert and flexible recruitment support." button="Enquire Now" />
    </>
  )
}
