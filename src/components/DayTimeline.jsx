import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { day } from '../content/site'
import { colors, ease } from '../theme'
import { Interlude } from './Chapter'
import { GaraMark } from './Gara'
import Reveal from './Reveal'

const views = [
  { id: 'you', label: 'Your day' },
  { id: 'us', label: 'Our day' },
]

export default function DayTimeline() {
  const [view, setView] = useState('you')

  return (
    <Interlude id="behind" tone="dark" moment={day.moment} icon="moon" className="py-24 sm:py-32">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="label text-gold">{day.moment}</p>
              <h2 className="display mt-5 text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.95]">{day.title}</h2>
              <p className="mt-6 max-w-sm text-lg leading-8 text-cream/70">{day.body}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-9 inline-flex rounded-full bg-cream/[0.07] p-1.5 ring-1 ring-cream/10" role="tablist" aria-label="Choose whose day to see">
                {views.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={view === item.id}
                    onClick={() => setView(item.id)}
                    className={`relative h-11 rounded-full px-6 text-sm font-medium transition-colors ${view === item.id ? 'text-ink' : 'text-cream/70 hover:text-cream'}`}
                  >
                    {view === item.id && (
                      <motion.span layoutId="day-view" className="absolute inset-0 rounded-full bg-cream" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                    )}
                    <span className="relative">{item.label}</span>
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <ol className="relative lg:col-span-7" aria-live="polite">
          <span className="absolute bottom-6 left-[11px] top-6 w-px bg-cream/15" aria-hidden="true" />
          {day.rows.map((row, index) => (
            <Reveal as="li" key={row.when} delay={index * 0.05} className="relative grid grid-cols-[24px_1fr] gap-6 pb-10 last:pb-0">
              <GaraMark className="relative mt-1 h-6 w-6 rounded-full bg-night" ring={colors.cream} centre={colors.gold} />
              <div>
                <p className="label text-gold">{row.when}</p>
                <div className="mt-3 min-h-[64px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={view}
                      className="display text-[clamp(1.4rem,2.4vw,2rem)] leading-snug"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4, delay: index * 0.04, ease }}
                    >
                      {row[view]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Interlude>
  )
}
