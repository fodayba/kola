import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { process, services } from '../content/site'
import { colors } from '../theme'
import { Interlude } from './Chapter'
import { GaraMark } from './Gara'
import Reveal from './Reveal'

// The process and the service options, summarised in one screen.
export default function HowItWorks() {
  return (
    <Interlude id="how-it-works" previous="cream" background="sand" tone="light" moment="Late morning" icon="sun" className="py-24 sm:py-28">
      <div className="shell">
        <Reveal>
          <p className="label text-plum">How it works</p>
          <h2 className="display mt-5 text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.95]">Simple from the first message.</h2>
        </Reveal>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 0.06} className="border-t border-ink/15 pt-6">
              <GaraMark className="h-7 w-7" ring={colors.ink} centre={colors.sunset} />
              <h3 className="display mt-5 text-[26px] leading-tight">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-ink/70">{step.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.1} className="mt-16 rounded-[26px] bg-cream p-7 sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="display text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">{services.title}</h3>
            <Link to="/services" className="group inline-flex items-center gap-2 text-sm font-semibold">
              Compare what’s included
              <ArrowRight size={16} strokeWidth={1.8} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-x-8 gap-y-6 border-t border-ink/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.items.map((item) => (
              <li key={item.name}>
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-[15px] leading-6 text-ink/65">{item.summary}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Interlude>
  )
}
