import { CONTACT_PAGE as C, COUNTRIES, EMAIL, PHONE, REQUIREMENTS } from '../content.js'
import LeadForm from '../components/LeadForm.jsx'
import { MailIcon, PhoneIcon, PinIcon } from '../components/icons.jsx'
import { PageHero } from '../components/ui.jsx'

const FIELDS = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'company', label: 'Company name', autoComplete: 'organization' },
  { name: 'email', label: 'Business email', type: 'email', autoComplete: 'email' },
  { name: 'country', label: 'Country / location', options: COUNTRIES },
  { name: 'requirement', label: 'Recruitment requirement', options: REQUIREMENTS, wide: true },
  { name: 'message', label: 'Message', type: 'textarea', optional: true, wide: true },
]

export default function Contact() {
  return (
    <>
      <PageHero title={C.title} text={C.text} photo="n_bay" alt="Marina Bay, Singapore, at dusk" />
      <section className="sec wrap contact">
        <div>
          <p className="big">{C.intro}</p>
          <ul className="contact-list">
            <li><MailIcon /><div><h2>Email Us</h2><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></li>
            <li><PhoneIcon /><div><h2>Call Us</h2><a href={`tel:${PHONE.replaceAll(' ', '')}`}>{PHONE}</a></div></li>
            <li><PinIcon /><div><h2>Our Locations</h2><p>Singapore & India</p></div></li>
          </ul>
        </div>
        <div className="form-card">
          <h2>Send Us an Enquiry</h2>
          <LeadForm form="Website enquiry" fields={FIELDS} />
        </div>
      </section>
    </>
  )
}
