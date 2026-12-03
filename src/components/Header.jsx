import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Link, NavLink } from 'react-router-dom'
import { brand, navigation } from '../content/site'
import { colors, ease } from '../theme'
import Gara, { GaraMark } from './Gara'
import MomentIcon from './MomentIcon'

export default function Header({ moment }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const dark = moment.tone === 'dark'

  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 40))

  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const tint = moment.sky || 'var(--sky, #f7f0e4)'

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${scrolled ? 'backdrop-blur-xl' : ''} ${dark ? 'text-cream' : 'text-ink'}`}
        style={{ backgroundColor: scrolled ? `color-mix(in srgb, ${tint} 82%, transparent)` : 'transparent' }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.4, ease }}
      >
        <div className="shell flex h-16 items-center justify-between sm:h-20">
          <Link to="/" className="flex items-center gap-2.5" aria-label={`${brand.fullName} home`}>
            <GaraMark className="h-8 w-8" ring={dark ? colors.cream : colors.indigo} />
            <span className="display text-[28px] leading-none">{brand.name}</span>
          </Link>

          <p className={`hidden items-center gap-2 text-[13px] md:flex ${dark ? 'text-cream/75' : 'text-ink/65'}`} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={moment.moment}
                className="flex items-center gap-2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <MomentIcon name={moment.icon} className={dark ? 'text-gold' : 'text-sunset'} />
                {moment.moment}
              </motion.span>
            </AnimatePresence>
          </p>

          <div className="flex items-center gap-5">
            <Link
              to="/contact"
              className={`hidden h-10 items-center gap-2 rounded-full border px-5 text-[13px] font-medium transition-colors sm:inline-flex ${
                dark ? 'border-cream/35 hover:bg-cream hover:text-ink' : 'border-ink/25 hover:bg-ink hover:text-cream'
              }`}
            >
              Plan an event
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <button type="button" onClick={() => setOpen(true)} className="group flex items-center gap-3 text-[13px] font-medium" aria-expanded={open} aria-controls="site-menu">
              Menu
              <span className="flex flex-col gap-[5px]" aria-hidden="true">
                <span className="block h-[1.5px] w-6 bg-current" />
                <span className="block h-[1.5px] w-6 bg-current transition-transform group-hover:-translate-x-1" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[60] flex bg-indigo text-cream"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex flex-1 flex-col px-5 pb-8 sm:px-10 lg:px-16">
              <div className="flex h-16 items-center justify-between sm:h-20">
                <span className="flex items-center gap-2.5">
                  <GaraMark className="h-8 w-8" ring={colors.cream} />
                  <span className="display text-[28px] leading-none">{brand.name}</span>
                </span>
                <button type="button" onClick={() => setOpen(false)} className="flex items-center gap-3 text-[13px] font-medium" aria-label="Close menu">
                  Close
                  <X size={20} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <nav className="my-auto py-8" aria-label="Main">
                <ul>
                  {navigation.map((item, index) => (
                    <motion.li
                      key={item.to}
                      initial={{ opacity: 0, y: 26 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + index * 0.05, duration: 0.6, ease }}
                    >
                      <NavLink
                        to={item.to}
                        end
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                          `display group inline-block py-1 text-[clamp(2.4rem,6vw,5rem)] leading-[1.08] transition-colors hover:text-cream ${isActive ? 'italic text-gold' : 'text-cream/70'}`
                        }
                      >
                        <span className="inline-block transition-transform duration-500 group-hover:translate-x-3">{item.label}</span>
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                className="flex flex-col gap-2 border-t border-cream/15 pt-6 text-sm text-cream/70 sm:flex-row sm:gap-8 sm:items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="group inline-flex h-11 items-center gap-2 self-start rounded-full bg-cream px-5 font-semibold text-ink sm:self-auto"
                >
                  Plan your event
                  <ArrowRight size={15} strokeWidth={1.8} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-cream sm:self-center">WhatsApp {brand.phoneDisplay}</a>
                <a href={`mailto:${brand.email}`} className="hover:text-cream sm:self-center">{brand.email}</a>
              </motion.div>
            </div>

            <motion.div
              className="relative hidden w-[36%] lg:block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              aria-hidden="true"
            >
              <Gara palette="night" size={170} className="absolute inset-0" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
