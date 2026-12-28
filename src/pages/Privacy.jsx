import { EMAIL } from '../content.js'

// DRAFT for the business owner to review before launch. Update it if the forms or tools on the site change.
const SECTIONS = [
  ['What we collect', 'When you complete a form on this website, we receive the details you enter, such as your name, company, email address, phone number and message.'],
  ['How we use it', 'We use these details to reply to your enquiry and discuss how we can support your recruitment. If you subscribe to Insights, we use your email address to send them.'],
  ['Your choices', 'You can ask to see, correct or delete the details you have sent us, or to stop receiving Insights.'],
]

export default function Privacy() {
  return (
    <article className="article wrap">
      <header><h1>Privacy</h1></header>
      <div className="article-body">
        {SECTIONS.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
        <section><h2>Contact</h2><p>Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with any privacy question or request.</p></section>
      </div>
    </article>
  )
}
