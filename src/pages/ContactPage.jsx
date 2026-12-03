import Enquiry from '../components/Enquiry'
import Faq from '../components/Faq'
import PageHero from '../components/PageHero'
import { pages } from '../content/site'
import { colors } from '../theme'

// Night turns to dawn as you reach the questions.
const sunrise = `linear-gradient(to bottom, ${colors.night} 0, ${colors.plum} 220px, ${colors.sunset} 420px, ${colors.apricot} 560px, ${colors.cream} 760px)`

export default function ContactPage() {
  return (
    <>
      <PageHero page={pages.contact} />
      <Enquiry />
      <div className="h-24 bg-night" aria-hidden="true" />
      <Faq gradient={sunrise} background="cream" moment="Sunrise" icon="sunrise" />
    </>
  )
}
