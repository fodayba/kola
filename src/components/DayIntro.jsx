import { dayIntro } from '../content/site'
import { Interlude } from './Chapter'
import Reveal from './Reveal'

export default function DayIntro() {
  return (
    <Interlude id="day-with-us" tone="light" moment="A day with us" icon="sunrise" className="pt-24 sm:pt-32">
      <div className="shell grid gap-6 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-8">
          <p className="label text-plum">A day with us</p>
          <h2 className="display mt-5 text-[clamp(3rem,7vw,6.6rem)] leading-[0.95]">{dayIntro.title}</h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-4">
          <p className="max-w-md text-lg leading-8 text-ink/70">{dayIntro.body}</p>
        </Reveal>
      </div>
    </Interlude>
  )
}
