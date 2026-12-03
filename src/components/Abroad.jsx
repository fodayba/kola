import { BadgeCheck, Plane, Video, Wallet } from 'lucide-react'
import { abroad } from '../content/site'
import { Interlude } from './Chapter'
import Gara from './Gara'
import Reveal from './Reveal'

const icons = [Video, BadgeCheck, Wallet, Plane]

export default function Abroad({ previous = 'dusk' }) {
  return (
    <Interlude id="abroad" previous={previous} background="plum" tone="dark" moment="Dusk" icon="sunset" className="py-24 sm:py-32">
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_260px)]" aria-hidden="true">
        <Gara palette="plum" size={200} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-plum via-plum/90 to-plum/40" aria-hidden="true" />

      <div className="shell relative">
        <Reveal className="max-w-3xl">
          <p className="label text-gold">Coming home to celebrate</p>
          <h2 className="display mt-5 text-[clamp(2.6rem,5.6vw,5rem)] leading-[0.98]">{abroad.title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-cream/75">{abroad.body}</p>
        </Reveal>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:max-w-[72%]">
          {abroad.points.map((point, index) => {
            const Icon = icons[index] ?? Video
            return (
              <Reveal as="li" key={point.title} delay={index * 0.06} className="rounded-[22px] bg-night/40 p-7 ring-1 ring-cream/10 backdrop-blur-sm">
                <Icon size={22} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                <h3 className="display mt-5 text-2xl">{point.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-cream/70">{point.text}</p>
              </Reveal>
            )
          })}
        </ul>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-lg border-l-2 border-gold pl-5 text-[15px] leading-7 text-cream/85">{abroad.note}</p>
        </Reveal>
      </div>
    </Interlude>
  )
}
