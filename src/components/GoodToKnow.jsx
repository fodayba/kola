import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { goodToKnow } from '../content/site'
import { Interlude } from './Chapter'
import Reveal from './Reveal'

export default function GoodToKnow() {
  return (
    <Interlude id="good-to-know" previous="sand" background="apricot" tone="light" moment="Afternoon" icon="sun" className="py-24 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="label text-plum">Good to know</p>
          <h2 className="display mt-5 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95]">The questions everyone asks.</h2>
          <Link to="/contact#faq" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold">
            Read all the answers
            <ArrowRight size={16} strokeWidth={1.8} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>
        <dl className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
          {goodToKnow.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.07} className="border-t border-ink/20 pt-6">
              <dt className="display text-[24px] leading-snug">{item.title}</dt>
              <dd className="mt-3 text-[15px] leading-7 text-ink/75">{item.text}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Interlude>
  )
}
