import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { blend, colors, ease } from '../theme'
import { GaraMark } from './Gara'
import MomentIcon from './MomentIcon'
import Reveal from './Reveal'

export function Interlude({ children, previous, background, tone, moment, icon, id, className = '', blendDistance, gradient }) {
  return (
    <section
      id={id}
      data-moment={moment}
      data-tone={tone}
      data-icon={icon}
      data-sky={background ? colors[background] : undefined}
      className={`relative overflow-hidden ${tone === 'dark' ? 'text-cream' : 'text-ink'} ${className}`}
      style={gradient ? { background: gradient } : background ? blend(previous, background, blendDistance) : undefined}
    >
      {children}
    </section>
  )
}

export default function Chapter({ chapter }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const mainY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40])
  const smallY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [100, -100])
  const dark = chapter.tone === 'dark'
  const right = chapter.layout === 'image-right'
  const [main, secondary] = chapter.images

  return (
    <section
      id={chapter.id}
      ref={ref}
      data-moment={chapter.moment}
      data-tone={chapter.tone}
      data-icon={chapter.icon}
      className={`relative overflow-hidden py-24 sm:py-32 ${dark ? 'text-cream' : 'text-ink'}`}
    >
      <div className="shell grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className={`relative lg:col-span-7 ${right ? 'lg:order-2 lg:col-start-6' : ''}`}>
          <motion.div
            className={`overflow-hidden rounded-[28px] ${dark ? 'bg-night/30' : 'bg-ink/5'} ${secondary ? (right ? 'sm:ml-[12%]' : 'sm:mr-[12%]') : ''}`}
            style={{ y: mainY }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.1, ease }}
          >
            <img src={main.src} alt={main.alt} loading="lazy" className="aspect-[4/5] w-full object-cover sm:aspect-[5/6]" />
          </motion.div>

          {secondary && (
            <motion.div
              className={`absolute -bottom-10 hidden w-[38%] overflow-hidden rounded-[22px] shadow-2xl shadow-night/25 sm:block ${right ? 'left-0' : 'right-0'}`}
              style={{ y: smallY }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, delay: 0.2, ease }}
            >
              <img src={secondary.src} alt={secondary.alt} loading="lazy" className="aspect-square w-full object-cover" />
            </motion.div>
          )}
        </div>

        <div className={`lg:col-span-5 ${right ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8'}`}>
          <Reveal>
            <p className={`label flex flex-wrap items-center gap-x-3 gap-y-1 ${dark ? 'text-gold' : 'text-plum'}`}>
              <span className="flex items-center gap-2">
                <MomentIcon name={chapter.icon} />
                {chapter.moment}
              </span>
              <span className={`h-px w-5 ${dark ? 'bg-cream/30' : 'bg-ink/25'}`} aria-hidden="true" />
              <span className={dark ? 'text-cream/75' : 'text-ink/65'}>{chapter.event}</span>
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h3 className="display mt-6 text-[clamp(2.8rem,5.6vw,5.4rem)] leading-[0.95]">{chapter.title}</h3>
          </Reveal>
          <Reveal delay={0.1}>
            <p className={`mt-6 max-w-md text-lg leading-8 ${dark ? 'text-cream/80' : 'text-ink/75'}`}>{chapter.story}</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-10">
            <p className={`label ${dark ? 'text-cream/50' : 'text-ink/50'}`}>What we take care of</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {chapter.handles.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-6">
                  <GaraMark className="mt-0.5 h-5 w-5 shrink-0" ring={dark ? colors.cream : colors.ink} centre={dark ? colors.gold : colors.sunset} />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
