import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { services } from '../content/site'
import { colors, ease } from '../theme'
import { Interlude } from './Chapter'
import { GaraMark } from './Gara'
import Reveal from './Reveal'

export default function Services({ previous = 'cream', background = 'sand', moment = 'Late morning' }) {
  const [active, setActive] = useState(0)
  const current = services.items[active]

  return (
    <Interlude id="services" previous={previous} background={background} tone="light" moment={moment} icon="sun" className="py-24 sm:py-32">
      <div className="shell">
        <Reveal>
          <p className="label text-plum">How we work</p>
          <h2 className="display mt-5 text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.95]">{services.title}</h2>
          <p className="mt-5 max-w-lg text-lg leading-8 text-ink/70">{services.body}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-5" delay={0.05}>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0" role="tablist" aria-label="Service options">
              {services.items.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  id={`service-tab-${index}`}
                  aria-selected={active === index}
                  aria-controls="service-panel"
                  onClick={() => setActive(index)}
                  className={`relative shrink-0 rounded-[20px] px-6 py-4 text-left transition-colors lg:py-6 ${active === index ? 'text-cream' : 'text-ink hover:bg-ink/5'}`}
                >
                  {active === index && (
                    <motion.span layoutId="service-active" className="absolute inset-0 rounded-[20px] bg-indigo" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
                  )}
                  <span className="display relative block text-2xl lg:text-[30px]">{item.name}</span>
                  <span className={`relative mt-1 hidden text-sm lg:block ${active === index ? 'text-cream/70' : 'text-ink/55'}`}>{item.summary}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-7" id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${active}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.name}
                className="h-full rounded-[24px] bg-cream p-8 sm:p-10"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease }}
              >
                <p className="display text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">{current.summary}</p>
                <p className="mt-4 text-[15px] leading-7 text-ink/65">
                  <span className="font-semibold text-ink">Best for: </span>
                  {current.bestFor}
                </p>
                <ul className="mt-8 grid gap-4 border-t border-ink/10 pt-8 sm:grid-cols-2">
                  {current.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] leading-6">
                      <GaraMark className="mt-0.5 h-5 w-5 shrink-0" ring={colors.ink} centre={colors.sunset} />
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="#enquire" className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold">
                  Ask for a quote
                  <ArrowRight size={16} strokeWidth={1.8} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-2xl text-sm leading-6 text-ink/60">{services.note}</p>
        </Reveal>
      </div>
    </Interlude>
  )
}
