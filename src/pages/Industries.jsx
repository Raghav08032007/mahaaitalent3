import { INDUSTRIES } from '../content.js'
import { Industries as IndustryCards, PageCta } from '../components/Sections.jsx'
import { PageHero } from '../components/ui.jsx'

export default function Industries() {
  return (
    <>
      <PageHero title={['Industries', 'We Support']} text={INDUSTRIES.text} photo="n_bay" alt="Marina Bay, Singapore, at dusk" />
      <IndustryCards title="Roles We Help You Fill" text={null} />
      <PageCta title={['Need Industry Talent Support', 'for Your Assignments?']} text="Let’s discuss your hiring needs and explore a flexible partnership." button="Enquire Now" />
    </>
  )
}
