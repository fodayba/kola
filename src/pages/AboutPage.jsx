import { motion } from 'motion/react'
import { Interlude } from '../components/Chapter'
import CtaBand from '../components/CtaBand'
import Gara from '../components/Gara'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { about, pages } from '../content/site'
import { ease } from '../theme'

export default function AboutPage() {
  return (
    <>
      <PageHero page={pages.about} />

      <Interlude id="story" previous="sunset" background="dusk" tone="light" moment="Sunset" icon="sunset" className="py-24 sm:py-32">
        <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <motion.div
            className="overflow-hidden rounded-[28px] bg-ink/10 lg:col-span-5"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease }}
          >
            <img src={about.story.image} alt={about.story.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </motion.div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <h2 className="display text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95]">{about.story.title}</h2>
            </Reveal>
            {about.story.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={0.05 * (index + 1)}>
                <p className="mt-6 max-w-xl text-lg leading-8 text-ink/80">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Interlude>

      <Interlude id="values" previous="dusk" background="plum" tone="dark" moment="Dusk" icon="sunset" className="py-24 sm:py-28">
        <div className="shell">
          <Reveal>
            <p className="label text-gold">How we work</p>
            <h2 className="display mt-5 text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.95]">What you can count on.</h2>
          </Reveal>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value, index) => (
              <Reveal as="li" key={value.title} delay={index * 0.06} className="border-t border-cream/20 pt-6">
                <h3 className="display text-[30px] italic">{value.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-cream/75">{value.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Interlude>

      <Interlude id="roots" previous="plum" background="indigo" tone="dark" moment="Nightfall" icon="moon" className="py-24 sm:py-32">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block [mask-image:linear-gradient(to_bottom,transparent,black_260px)]" aria-hidden="true">
          <Gara palette="indigo" size={180} />
          <div className="absolute inset-0 bg-gradient-to-r from-indigo to-transparent" />
        </div>
        <div className="shell relative">
          <Reveal className="max-w-xl">
            <p className="label text-gold">Rooted in Salone</p>
            <h2 className="display mt-5 text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95]">{about.roots.title}</h2>
            <p className="mt-6 text-lg leading-8 text-cream/80">{about.roots.text}</p>
          </Reveal>
        </div>
      </Interlude>

      <CtaBand from="indigo" title="Let’s make something together." />
    </>
  )
}
