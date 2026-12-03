import { Check } from 'lucide-react'
import Abroad from '../components/Abroad'
import { Interlude } from '../components/Chapter'
import CtaBand from '../components/CtaBand'
import { GaraMark } from '../components/Gara'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Services from '../components/Services'
import { alwaysIncluded, pages, payments, process } from '../content/site'
import { colors } from '../theme'

export default function ServicesPage() {
  return (
    <>
      <PageHero page={pages.services} />
      <Services previous="apricot" background="sand" moment="Afternoon" />

      <Interlude id="process" previous="sand" background="cream" tone="light" moment="Afternoon" icon="sun" className="py-24 sm:py-28">
        <div className="shell">
          <Reveal>
            <p className="label text-plum">The process</p>
            <h2 className="display mt-5 text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.95]">From hello to the last guest.</h2>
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
        </div>
      </Interlude>

      <Interlude id="included" previous="cream" background="apricot" tone="light" moment="Late afternoon" icon="sun" className="py-24 sm:py-28">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="label text-plum">With every option</p>
              <h2 className="display mt-5 text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95]">Always included.</h2>
            </Reveal>
            <ul className="mt-10 grid gap-8 sm:grid-cols-2">
              {alwaysIncluded.map((item, index) => (
                <Reveal as="li" key={item.title} delay={index * 0.06} className="border-t border-ink/20 pt-5">
                  <h3 className="display text-[24px]">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-ink/75">{item.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={0.1} className="self-start rounded-[26px] bg-cream p-8 sm:p-10 lg:col-span-5">
            <h2 className="display text-[clamp(2rem,3.4vw,2.8rem)] leading-tight">{payments.title}</h2>
            <ul className="mt-6 space-y-4">
              {payments.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] leading-7">
                  <Check size={18} strokeWidth={1.8} className="mt-1 shrink-0 text-sunset" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Interlude>

      <Abroad previous="apricot" />
      <CtaBand from="plum" />
    </>
  )
}
