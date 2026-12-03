import Enquiry from '../components/Enquiry'
import Faq from '../components/Faq'
import PageHero from '../components/PageHero'
import { pages } from '../content/site'
import { colors } from '../theme'

// Night turns to dawn between the form and the questions.
const sunrise = `linear-gradient(to bottom, ${colors.night} 0%, ${colors.plum} 35%, ${colors.sunset} 62%, ${colors.apricot} 80%, ${colors.cream} 100%)`

export default function ContactPage() {
  return (
    <>
      <PageHero page={pages.contact} />
      <Enquiry />
      <div
        data-moment="Sunrise"
        data-tone="dark"
        data-icon="sunrise"
        data-sky={colors.plum}
        className="h-[55vh] min-h-[320px]"
        style={{ background: sunrise }}
        aria-hidden="true"
      />
      <Faq previous="cream" background="cream" moment="Sunrise" icon="sunrise" />
    </>
  )
}
