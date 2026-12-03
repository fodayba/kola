import { useEffect, useRef, useState } from 'react'
import { ChevronsLeftRight } from 'lucide-react'
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'motion/react'
import { magic } from '../content/site'
import { ease } from '../theme'
import { Interlude } from './Chapter'
import Reveal from './Reveal'

export default function BeforeAfter() {
  const frame = useRef(null)
  const inView = useInView(frame, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const position = useMotionValue(50)
  const [value, setValue] = useState(50)
  const [touched, setTouched] = useState(false)
  const clip = useTransform(position, (p) => `inset(0 ${100 - p}% 0 0)`)
  const handleLeft = useTransform(position, (p) => `${p}%`)

  useMotionValueEvent(position, 'change', (p) => setValue(Math.round(p)))

  // A gentle sweep the first time the slider appears, to show it can be dragged.
  useEffect(() => {
    if (!inView || reduce || touched) return undefined
    const controls = animate(position, [50, 22, 78, 50], { duration: 2.6, ease: 'easeInOut', delay: 0.3 })
    return () => controls.stop()
  }, [inView, reduce, touched, position])

  const update = (next) => {
    setTouched(true)
    position.set(Math.min(100, Math.max(0, next)))
  }

  return (
    <Interlude id="magic" tone="light" moment={magic.moment} icon="sun" className="py-24 sm:py-32">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="label text-plum">{magic.moment}</p>
            <h2 className="display mt-5 text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.98]">{magic.title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="text-lg leading-8 text-ink/70">{magic.body}</p>
          </Reveal>
        </div>

        <motion.div
          ref={frame}
          className="relative mt-12 aspect-[4/5] select-none overflow-hidden rounded-[28px] bg-ink/10 sm:aspect-[16/9]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease }}
        >
          <img src={magic.after.src} alt={magic.after.alt} className="absolute inset-0 h-full w-full object-cover saturate-[1.15]" loading="lazy" draggable="false" />
          <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
            <img src={magic.before.src} alt={magic.before.alt} className="absolute inset-0 h-full w-full object-cover grayscale-[70%] brightness-95" loading="lazy" draggable="false" />
          </motion.div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-night/50 to-transparent" aria-hidden="true" />
          <span className="label absolute bottom-5 left-6 text-cream">Before</span>
          <span className="label absolute bottom-5 right-6 text-cream">After</span>

          <motion.div className="pointer-events-none absolute inset-y-0 -ml-px w-0.5 bg-cream" style={{ left: handleLeft }} aria-hidden="true">
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-ink shadow-xl">
              <ChevronsLeftRight size={22} strokeWidth={1.5} />
            </span>
          </motion.div>

          <input
            type="range"
            min="0"
            max="100"
            value={value}
            onChange={(event) => update(Number(event.target.value))}
            onPointerDown={() => setTouched(true)}
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            aria-label="Compare the venue before and after setup"
          />
        </motion.div>
      </div>
    </Interlude>
  )
}
