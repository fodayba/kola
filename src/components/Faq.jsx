import { useState } from 'react'
import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { brand, faqs } from '../content/site'
import { ease } from '../theme'
import { Interlude } from './Chapter'
import Reveal from './Reveal'

export default function Faq({ previous = 'apricot', background = 'dusk', moment = 'Sunset', icon = 'sunset', blendDistance, gradient }) {
  const [open, setOpen] = useState(0)

  return (
    <Interlude id="faq" previous={previous} background={background} blendDistance={blendDistance} gradient={gradient} tone="light" moment={moment} icon={icon} className="py-24 sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="label text-plum">Good to know</p>
          <h2 className="display mt-5 text-[clamp(2.8rem,5vw,4.6rem)] leading-[0.95]">Questions, answered.</h2>
          <p className="mt-5 max-w-sm text-lg leading-8 text-ink/75">
            Anything else?{' '}
            <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer" className="font-medium text-ink underline decoration-plum decoration-2 underline-offset-4">
              Message us on WhatsApp
            </a>
            .
          </p>
        </Reveal>

        <div className="border-t border-ink/15 lg:col-span-8">
          {faqs.map((item, index) => {
            const isOpen = open === index
            return (
              <Reveal key={item.q} delay={index * 0.03} className="border-b border-ink/15">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${index}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="display text-[clamp(1.3rem,2.2vw,1.75rem)] leading-snug">{item.q}</span>
                    <motion.span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen ? 'bg-ink text-cream' : 'bg-ink/5'}`}
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease }}
                    >
                      <Plus size={18} strokeWidth={1.6} aria-hidden="true" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${index}`}
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                    >
                      <p className="max-w-2xl pb-7 text-[16px] leading-8 text-ink/75">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Interlude>
  )
}
