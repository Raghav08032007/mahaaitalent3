import { useState } from 'react'
import { Check } from 'lucide-react'
import { PARTNER_PAGE as P, REQUIREMENTS, SPECIALISATIONS } from '../content.js'
import LeadForm from '../components/LeadForm.jsx'
import { Lines } from '../components/ui.jsx'

const person = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'company', label: 'Company name', autoComplete: 'organization' },
  { name: 'email', label: 'Business email', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', optional: true },
]
const AGENCY = [
  ...person,
  { name: 'market', label: 'Your market', options: ['Singapore', 'UK', 'US', 'Other'] },
  { name: 'support', label: 'Support needed', options: REQUIREMENTS },
]
const EMPLOYER = [
  ...person,
  { name: 'hiring', label: 'Hiring for', options: [...SPECIALISATIONS.items.map((i) => i.title), 'Other'] },
  { name: 'roles', label: 'Number of roles', type: 'number', optional: true },
]

/** One screen, one job: collect the lead. */
export default function Partner({ employers: start = false }) {
  const [employers, setEmployers] = useState(start)
  return (
    <section className="partner">
      <div className="wrap">
        <div className="ph-copy">
          <h1><Lines of={P.title} /></h1>
          <p>{P.text}</p>
          <ul className="ticks">{P.points.map((p) => <li key={p}><Check aria-hidden="true" />{p}</li>)}</ul>
        </div>
        <div className="form-card">
          <h2>Partner With Us</h2>
          <div className="switch" role="group" aria-label="Who you are">
            <button type="button" aria-pressed={!employers} onClick={() => setEmployers(false)}>Recruitment agency</button>
            <button type="button" aria-pressed={employers} onClick={() => setEmployers(true)}>Employer in India</button>
          </div>
          <LeadForm
            form={employers ? 'Employer enquiry (India)' : 'Agency partnership enquiry'}
            fields={employers ? EMPLOYER : AGENCY} button="Let’s Connect"
          />
        </div>
      </div>
    </section>
  )
}
