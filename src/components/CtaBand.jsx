import { ArrowRight, MessageCircle } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { brand, enquiry } from '../content/site'
import { colors, ease } from '../theme'
import Moon from './Moon'
import Stars from './Stars'

// The closing call to action. The sun sets behind the heading as it scrolls in,
// and each event type is a one-tap shortcut into the enquiry form.
export default function CtaBand({ from = 'apricot', title = 'Tell us what you’re celebrating.' }) {
  const reduce = useReducedMotion()

  return (
    <section
      data-moment="Tonight"
      data-tone="dark"
      data-icon="moonStar"
      data-sky={colors.night}
      className="relative overflow-hidden pb-24 pt-40 text-cream sm:pb-32 sm:pt-52"
      style={{ background: `linear-gradient(to bottom, ${colors[from]} 0%, ${colors.sunset} 14%, ${colors.plum} 34%, ${colors.night} 62%)` }}
    >
      <div className="absolute inset-x-0 bottom-0 top-[40%]" aria-hidden="true">
        <Stars />
      </div>
      <Moon className="right-[8%] top-[46%]" />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[6%] h-[300px] w-[300px] -translate-x-1/2 rounded-full sm:h-[380px] sm:w-[380px]"
        style={{ backgroundColor: '#ff9445', boxShadow: '0 0 120px 40px rgba(255, 148, 69, 0.35)' }}
        initial={reduce ? false : { y: -40, opacity: 1 }}
        whileInView={{ y: 120, opacity: 0 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ duration: 2.4, ease }}
        aria-hidden="true"
      />

      <div className="shell relative text-center">
        <h2 className="display mx-auto max-w-4xl text-[clamp(3rem,7.5vw,7rem)] leading-[0.95]">{title}</h2>
        <p className="mx-auto mt-6 max-w-md text-lg leading-8 text-cream/75">Pick one to get started. A rough idea is all we need.</p>

        <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
          {enquiry.eventTypes.map((type) => (
            <li key={type}>
              <Link
                to={`/contact?type=${encodeURIComponent(type)}#enquire`}
                className="inline-flex h-11 items-center rounded-full bg-cream/[0.08] px-5 text-sm ring-1 ring-cream/15 transition-colors hover:bg-cream hover:text-ink"
              >
                {type}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/contact"
            className="group inline-flex h-13 items-center gap-2 rounded-full bg-cream px-7 text-sm font-semibold text-ink transition-colors hover:bg-sand"
          >
            Plan your event
            <ArrowRight size={16} strokeWidth={1.8} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <a
            href={`https://wa.me/${brand.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-13 items-center gap-2 rounded-full border border-cream/30 px-7 text-sm font-semibold transition-colors hover:bg-cream/10"
          >
            <MessageCircle size={17} strokeWidth={1.7} aria-hidden="true" />
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  )
}
