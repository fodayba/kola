import { MapPin } from 'lucide-react'
import { places } from '../content/site'
import { Interlude } from './Chapter'
import Reveal from './Reveal'

export default function Places({ previous = 'sand', background = 'apricot', moment = 'Afternoon' }) {
  return (
    <Interlude id="places" previous={previous} background={background} tone="light" moment={moment} icon="sun" className="py-24 sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="label text-plum">Around Freetown</p>
          <h2 className="display mt-5 text-[clamp(2.8rem,5.4vw,5rem)] leading-[0.95]">{places.title}</h2>
          <p className="mt-5 max-w-sm text-lg leading-8 text-ink/70">{places.body}</p>
        </Reveal>
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
          {places.items.map((place, index) => (
            <Reveal as="li" key={place.name} delay={(index % 2) * 0.05} className="flex gap-4 border-t border-ink/10 py-6">
              <MapPin size={18} strokeWidth={1.6} className="mt-1.5 shrink-0 text-plum" aria-hidden="true" />
              <div>
                <h3 className="display text-[26px] leading-tight">{place.name}</h3>
                <p className="mt-1.5 text-[15px] leading-7 text-ink/65">{place.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Interlude>
  )
}
