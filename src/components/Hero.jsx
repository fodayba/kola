import { useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { hero } from '../content/site'
import { ease } from '../theme'

export default function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -140])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section
      id="top"
      ref={ref}
      data-moment="Sunrise"
      data-tone="light"
      data-icon="sunrise"
      className="relative flex min-h-[100svh] flex-col justify-end text-ink"
    >
      <motion.div className="shell relative pb-14 pt-32 sm:pb-20" style={{ y: titleY, opacity: fade }}>
        <motion.p
          className="label text-plum"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease }}
        >
          {hero.kicker}
        </motion.p>

        <h1 className="display mt-5 text-[clamp(4rem,12.5vw,12rem)] leading-[0.88]">
          {hero.title.map((line, index) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={`block ${index === hero.title.length - 1 ? 'italic sm:pl-[12%]' : ''}`}
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.7 + index * 0.15, duration: 1.2, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="mt-10 flex flex-col gap-8 border-t border-ink/15 pt-8 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.9, ease }}
        >
          <p className="max-w-lg text-lg leading-8 text-ink/75">{hero.body}</p>
          <a href="#day-with-us" className="group flex shrink-0 items-center gap-4 self-start text-sm font-medium sm:self-auto">
            Spend a day with us
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/30 transition-colors group-hover:bg-ink group-hover:text-cream">
              <motion.span
                className="flex"
                animate={reduce ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" />
              </motion.span>
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
