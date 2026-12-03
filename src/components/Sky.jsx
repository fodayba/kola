import { useCallback, useEffect, useRef } from 'react'
import { animate, motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { finale, scenes } from '../scenes'
import Stars from './Stars'

const toRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const mix = (a, b, t) => a + (b - a) * t
const mixColor = (a, b, t) => {
  const [r1, g1, b1] = toRgb(a)
  const [r2, g2, b2] = toRgb(b)
  return `rgb(${Math.round(mix(r1, r2, t))}, ${Math.round(mix(g1, g2, t))}, ${Math.round(mix(b1, b2, t))})`
}
const ease = (t) => t * t * (3 - 2 * t)

// One sky for the whole story. It sits behind the sections, changes colour as
// you scroll, and carries the sun across the day and the moon into the night.
export default function Sky({ storyRef }) {
  const reduce = useReducedMotion()
  const stops = useRef([])
  const { scrollYProgress } = useScroll({ target: storyRef, offset: ['start start', 'end end'] })

  const sky = useMotionValue(scenes[0].sky)
  const sunX = useMotionValue(scenes[0].sun.x)
  const sunY = useMotionValue(scenes[0].sun.y)
  const sunSize = useMotionValue(scenes[0].sun.size)
  const sunColor = useMotionValue(scenes[0].sun.color)
  const sunOpacity = useMotionValue(1)
  const moon = useMotionValue(0)
  const rise = useMotionValue(reduce ? 0 : 45)

  const apply = useCallback(
    (progress) => {
      const list = stops.current
      if (!list.length) return
      let a = list[0]
      let b = list[list.length - 1]
      if (progress <= a.at) b = a
      else if (progress >= b.at) a = b
      else {
        for (let i = 0; i < list.length - 1; i += 1) {
          if (progress >= list[i].at && progress <= list[i + 1].at) {
            a = list[i]
            b = list[i + 1]
            break
          }
        }
      }
      const t = a === b ? 0 : ease((progress - a.at) / (b.at - a.at))
      const colour = mixColor(a.sky, b.sky, t)
      sky.set(colour)
      document.documentElement.style.setProperty('--sky', colour)
      sunX.set(mix(a.sun.x, b.sun.x, t))
      sunY.set(mix(a.sun.y, b.sun.y, t) + rise.get())
      sunSize.set(mix(a.sun.size, b.sun.size, t))
      sunColor.set(mixColor(a.sun.color, b.sun.color, t))
      sunOpacity.set(mix(a.sun.opacity, b.sun.opacity, t))
      moon.set(mix(a.moon, b.moon, t))
    },
    [sky, sunX, sunY, sunSize, sunColor, sunOpacity, moon, rise],
  )

  // Work out where each scene sits in the scroll, and re-measure as images load.
  useEffect(() => {
    const story = storyRef.current
    if (!story) return undefined

    const measure = () => {
      const top = story.getBoundingClientRect().top + window.scrollY
      const range = Math.max(1, story.offsetHeight - window.innerHeight)
      const measured = scenes
        .map((scene, index) => {
          const element = document.getElementById(scene.id)
          if (!element) return null
          if (index === 0) return { ...scene, at: 0 }
          const box = element.getBoundingClientRect()
          const centre = box.top + window.scrollY + box.height / 2
          return { ...scene, at: Math.min(0.98, Math.max(0, (centre - window.innerHeight / 2 - top) / range)) }
        })
        .filter(Boolean)
      stops.current = [...measured, { ...finale, at: 1 }]
      apply(scrollYProgress.get())
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(story)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [storyRef, apply, scrollYProgress])

  // The sun rises when the page first loads.
  useEffect(() => {
    if (reduce) return undefined
    const controls = animate(rise, 0, {
      duration: 2.4,
      delay: 0.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: () => apply(scrollYProgress.get()),
    })
    return () => controls.stop()
  }, [reduce, rise, apply, scrollYProgress])

  useMotionValueEvent(scrollYProgress, 'change', apply)

  const left = useMotionTemplate`${sunX}%`
  const top = useMotionTemplate`${sunY}%`
  const glow = useMotionTemplate`radial-gradient(circle at ${sunX}% ${sunY}%, ${sunColor} 0%, transparent 45%)`
  const halo = useMotionTemplate`radial-gradient(circle, ${sunColor} 0%, transparent 68%)`

  return (
    <div className="pointer-events-none sticky top-0 z-0 -mb-[100svh] h-[100svh] overflow-hidden" aria-hidden="true">
      <motion.div className="absolute inset-0" style={{ backgroundColor: sky }} />
      <motion.div className="absolute inset-0" style={{ opacity: sunOpacity }}>
        <motion.div className="absolute inset-0 opacity-70" style={{ backgroundImage: glow }} />
      </motion.div>

      <motion.div className="absolute inset-0" style={{ opacity: moon }}>
        <Stars />
        <div className="absolute right-[4%] top-[11%] h-28 w-28 rounded-full bg-cream/10 blur-2xl" />
        <div className="absolute right-[6%] top-[13%] h-14 w-14 rounded-full shadow-[inset_-12px_5px_0_0_#f7f0e4]" />
      </motion.div>

      <motion.div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left, top, width: sunSize, height: sunSize, opacity: sunOpacity }}>
        <motion.div className="absolute -inset-[60%] rounded-full" style={{ backgroundImage: halo, opacity: 0.7 }} />
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ backgroundColor: sunColor, boxShadow: '0 0 90px 20px rgba(255, 200, 130, 0.45)' }}
        />
      </motion.div>
    </div>
  )
}
