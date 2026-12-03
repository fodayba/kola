import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { interlude } from '../content/site'

// Night gives way to a new dawn, and the story turns to the practical details.
export default function Tomorrow() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [90, -90])
  const opacity = useTransform(scrollYProgress, [0.25, 0.45, 0.65, 0.85], [0, 1, 1, 0])

  return (
    <section
      id="tomorrow"
      ref={ref}
      data-moment="Next morning"
      data-tone="light"
      data-icon="sunrise"
      className="relative flex min-h-[130vh] items-center text-ink"
    >
      <motion.div className="shell text-center" style={{ y, opacity }}>
        <h2 className="display mx-auto max-w-4xl text-[clamp(3rem,8vw,7.5rem)] leading-[0.95]">
          Tomorrow, we do it <span className="italic">all again.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-lg leading-8 text-ink/75">{interlude.body}</p>
      </motion.div>
    </section>
  )
}
