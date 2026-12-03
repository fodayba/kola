import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import CtaBand from '../components/CtaBand'
import { GaraMark } from '../components/Gara'
import PageHero from '../components/PageHero'
import Places from '../components/Places'
import Reveal from '../components/Reveal'
import { events, pages } from '../content/site'
import { blend, colors, ease } from '../theme'

export default function EventsPage() {
  return (
    <>
      <PageHero page={pages.events}>
        <motion.ul
          className="mt-10 flex flex-wrap gap-2"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          aria-label="Jump to an event type"
        >
          {events.map((event) => (
            <li key={event.id}>
              <a href={`#${event.id}`} className="inline-flex h-10 items-center rounded-full bg-cream/80 px-4 text-sm font-medium text-ink ring-1 ring-ink/10 transition-colors hover:bg-ink hover:text-cream">
                {event.name}
              </a>
            </li>
          ))}
        </motion.ul>
      </PageHero>

      {events.map((event, index) => {
        const right = index % 2 === 1
        const background = index % 2 === 0 ? 'cream' : 'sand'
        const previous = index === 0 ? null : index % 2 === 0 ? 'sand' : 'cream'
        return (
          <section
            key={event.id}
            id={event.id}
            data-moment="Midday"
            data-tone="light"
            data-icon="sun"
            data-sky={colors[background]}
            className="py-20 sm:py-28"
            style={previous ? blend(previous, background, 120) : { background: `linear-gradient(to bottom, ${pages.events.sky} 0, ${colors.cream} 200px)` }}
          >
            <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <motion.div
                className={`overflow-hidden rounded-[28px] bg-ink/5 lg:col-span-6 ${right ? 'lg:order-2 lg:col-start-7' : ''}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1, ease }}
              >
                <img src={event.image} alt={event.alt} loading="lazy" className="aspect-[4/3] w-full object-cover lg:aspect-[5/6]" />
              </motion.div>

              <div className={`lg:col-span-5 ${right ? 'lg:order-1' : 'lg:col-start-8'}`}>
                <Reveal>
                  <h2 className="display text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95]">{event.name}</h2>
                  <p className="mt-6 max-w-md text-lg leading-8 text-ink/75">{event.text}</p>
                </Reveal>
                <Reveal delay={0.1} className="mt-9">
                  <p className="label text-ink/50">What we take care of</p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {event.handles.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[15px] leading-6">
                        <GaraMark className="mt-0.5 h-5 w-5 shrink-0" ring={colors.ink} centre={colors.sunset} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={0.15}>
                  <Link
                    to={`/contact?type=${encodeURIComponent(event.enquiry)}#enquire`}
                    className="group mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-cream transition-colors hover:bg-indigo"
                  >
                    {event.cta}
                    <ArrowRight size={16} strokeWidth={1.8} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </Reveal>
              </div>
            </div>
          </section>
        )
      })}

      <Places previous={events.length % 2 === 0 ? 'sand' : 'cream'} background="apricot" moment="Afternoon" />
      <CtaBand from="apricot" />
    </>
  )
}
