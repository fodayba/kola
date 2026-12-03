import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { events } from '../content/site'
import { ease } from '../theme'
import { Interlude } from './Chapter'
import Reveal from './Reveal'

// A quick answer to "do you do my kind of event?", with the detail one click away.
export default function EventsPreview() {
  return (
    <Interlude id="celebrations" background="cream" tone="light" moment="Next morning" icon="sunrise" className="py-24 sm:py-28">
      <div className="shell flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <p className="label text-plum">What we plan</p>
          <h2 className="display mt-5 text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.95]">Every kind of celebration.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Link to="/events" className="group inline-flex items-center gap-2 text-sm font-semibold">
            See every event in detail
            <ArrowRight size={16} strokeWidth={1.8} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>

      <ul className="no-scrollbar mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 md:scroll-px-10 md:px-10 lg:mx-auto lg:grid lg:w-[min(calc(100%-80px),1280px)] lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
        {events.map((event, index) => (
          <motion.li
            key={event.id}
            className="w-[70vw] max-w-[300px] shrink-0 snap-start lg:w-auto lg:max-w-none"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: (index % 4) * 0.06, ease }}
          >
            <Link to={`/events#${event.id}`} className="group relative block overflow-hidden rounded-[22px] bg-ink">
              <img src={event.image} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover opacity-90 transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
                <h3 className="display text-[24px] leading-tight">{event.name}</h3>
                <p className="mt-1.5 text-[13px] leading-5 text-cream/80">{event.short}</p>
              </div>
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-ink opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">
                <ArrowUpRight size={16} strokeWidth={1.8} />
              </span>
            </Link>
          </motion.li>
        ))}
        <li className="w-[70vw] max-w-[300px] shrink-0 snap-start lg:w-auto lg:max-w-none">
          <Link
            to="/contact"
            className="group flex h-full min-h-[280px] flex-col justify-between rounded-[22px] border border-ink/15 p-6 transition-colors hover:bg-ink hover:text-cream"
          >
            <p className="display text-[26px] leading-tight">Planning something else?</p>
            <span className="inline-flex items-center gap-2 text-sm font-semibold">
              Tell us about it
              <ArrowRight size={16} strokeWidth={1.8} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </li>
      </ul>
    </Interlude>
  )
}
