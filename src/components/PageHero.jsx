import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import usePageMeta from '../hooks/usePageMeta'
import { ease } from '../theme'
import MomentIcon from './MomentIcon'
import Moon from './Moon'
import Stars from './Stars'

// The opening of every inner page: a sky at that page's time of day,
// with the sun (or moon) in its place and a large title.
export default function PageHero({ page, children }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const dark = page.tone === 'dark'
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sunDrift = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 160])
  const titleY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -80])
  usePageMeta(page.kicker, page.sky)

  return (
    <section
      ref={ref}
      data-moment={page.moment}
      data-tone={dark ? 'dark' : 'light'}
      data-icon={page.icon}
      data-sky={page.sky}
      className={`relative flex min-h-[78svh] items-end overflow-hidden ${dark ? 'text-cream' : 'text-ink'}`}
      style={{ backgroundColor: page.sky }}
    >
      {page.sun ? (
        <>
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{ backgroundImage: `radial-gradient(circle at ${page.sun.x}% ${page.sun.y}%, ${page.sun.color} 0%, transparent 45%)` }}
            aria-hidden="true"
          />
          <motion.div
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${page.sun.x}%`, top: `${page.sun.y}%`, width: page.sun.size, height: page.sun.size, y: sunDrift }}
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, ease }}
            aria-hidden="true"
          >
            <div className="absolute -inset-[60%] rounded-full opacity-70" style={{ backgroundImage: `radial-gradient(circle, ${page.sun.color} 0%, transparent 68%)` }} />
            <div className="absolute inset-0 rounded-full" style={{ backgroundColor: page.sun.color, boxShadow: '0 0 90px 20px rgba(255, 200, 130, 0.45)' }} />
          </motion.div>
        </>
      ) : (
        <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6 }}>
          <Stars />
          <Moon className="right-[10%] top-[24%]" />
        </motion.div>
      )}

      <motion.div className="shell relative pb-16 pt-36 sm:pb-20" style={{ y: titleY }}>
        <motion.p
          className={`label flex items-center gap-2 ${dark ? 'text-gold' : 'text-plum'}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease }}
        >
          <MomentIcon name={page.icon} />
          {page.kicker}
        </motion.p>
        <h1 className="display mt-5 max-w-5xl overflow-hidden pb-[0.08em] text-[clamp(3.4rem,9vw,8.4rem)] leading-[0.92]">
          <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: 0.3, duration: 1.1, ease }}>
            {page.title}
          </motion.span>
        </h1>
        <motion.p
          className={`mt-7 max-w-xl text-lg leading-8 ${dark ? 'text-cream/75' : 'text-ink/75'}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease }}
        >
          {page.body}
        </motion.p>
        {children}
      </motion.div>
    </section>
  )
}
