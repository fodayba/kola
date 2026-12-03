import { motion } from 'motion/react'
import { ease } from '../theme'

export default function Reveal({ as = 'div', children, className, delay = 0, y = 28, ...props }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease }}
      {...props}
    >
      {children}
    </Component>
  )
}
