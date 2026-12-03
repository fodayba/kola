import { useState } from 'react'
import { Check, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useSearchParams } from 'react-router-dom'
import { brand, enquiry } from '../content/site'
import { ease } from '../theme'
import { Interlude } from './Chapter'
import Reveal from './Reveal'
import Stars from './Stars'

const empty = { type: '', date: '', guests: '', name: '', contact: '', message: '' }
const field =
  'mt-2 h-12 w-full rounded-xl border border-cream/15 bg-cream/[0.06] px-4 text-[15px] text-cream placeholder:text-cream/35 transition-colors focus:border-gold focus:outline-none'

function buildMessage(form) {
  const details = [
    `Event: ${form.type}`,
    `Date: ${form.date || 'Not decided yet'}`,
    `Guests: ${form.guests || 'Not sure yet'}`,
    `Name: ${form.name}`,
    form.contact && `Contact: ${form.contact}`,
    form.message && `About it: ${form.message}`,
  ].filter(Boolean)
  return [`Hello ${brand.name}! I'd like to plan an event.`, '', ...details].join('\n')
}

export default function Enquiry() {
  const [params] = useSearchParams()
  const [form, setForm] = useState(() => {
    const type = params.get('type')
    return { ...empty, type: enquiry.eventTypes.includes(type) ? type : '' }
  })
  const [error, setError] = useState('')
  const [sent, setSent] = useState('')

  const set = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
    setError('')
  }

  const submit = (event) => {
    event.preventDefault()
    if (!form.type) return setError('Choose what you are celebrating.')
    if (!form.name.trim()) return setError('Tell us your name.')

    const text = buildMessage(form)
    const channel = event.nativeEvent.submitter?.value ?? 'whatsapp'
    if (channel === 'email') {
      window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(`${form.type} enquiry from ${form.name}`)}&body=${encodeURIComponent(text)}`
    } else {
      window.open(`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    }
    setSent(channel === 'email' ? 'your email app' : 'WhatsApp')
  }

  return (
    <Interlude id="enquire" background="night" tone="dark" moment="Tonight" icon="moonStar" className="pb-24 pt-10 sm:pb-32">
      <Stars />
      <div className="shell relative grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 className="display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1]">Send us the details.</h2>
          <p className="mt-5 max-w-sm text-[17px] leading-8 text-cream/70">{enquiry.body}</p>
          <p className="label mt-12 text-cream/50">Or reach us directly</p>
          <ul className="mt-5 space-y-4 text-[15px]">
            <li>
              <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-gold">
                <MessageCircle size={18} strokeWidth={1.6} className="text-gold" aria-hidden="true" />
                WhatsApp {brand.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`tel:${brand.phoneHref}`} className="flex items-center gap-3 hover:text-gold">
                <Phone size={18} strokeWidth={1.6} className="text-gold" aria-hidden="true" />
                {brand.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${brand.email}`} className="flex items-center gap-3 hover:text-gold">
                <Mail size={18} strokeWidth={1.6} className="text-gold" aria-hidden="true" />
                {brand.email}
              </a>
            </li>
            <li className="flex items-center gap-3 text-cream/75">
              <MapPin size={18} strokeWidth={1.6} className="text-gold" aria-hidden="true" />
              {brand.city}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form onSubmit={submit} noValidate className="rounded-[28px] bg-night/70 p-6 ring-1 ring-cream/10 backdrop-blur-md sm:p-10">
            <fieldset>
              <legend className="text-sm font-medium">What are we celebrating?</legend>
              <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Event type">
                {enquiry.eventTypes.map((type) => {
                  const selected = form.type === type
                  return (
                    <button
                      key={type}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => set('type', type)}
                      className={`h-10 rounded-full px-4 text-sm transition-colors ${selected ? 'bg-cream text-ink' : 'bg-cream/[0.08] text-cream/85 hover:bg-cream/15'}`}
                    >
                      {type}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Date
                <input type="date" value={form.date} onChange={(e) => set('date', e.target.value)} className={`${field} [color-scheme:dark]`} />
              </label>
              <label className="text-sm font-medium">
                Guests
                <select value={form.guests} onChange={(e) => set('guests', e.target.value)} className={`${field} [color-scheme:dark]`}>
                  <option value="">Choose a range</option>
                  {enquiry.guestOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Your name
                <input value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" className={field} />
              </label>
              <label className="text-sm font-medium">
                Phone or email
                <input value={form.contact} onChange={(e) => set('contact', e.target.value)} autoComplete="email" placeholder="So we can reply" className={field} />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Anything else?
                <textarea
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  rows={3}
                  placeholder="The venue, the theme, the number of kids…"
                  className={`${field} h-auto resize-none py-3 leading-6`}
                />
              </label>
            </div>

            <AnimatePresence>
              {error && (
                <motion.p role="alert" className="mt-5 text-sm font-medium text-gold" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="submit" value="whatsapp" className="inline-flex h-13 flex-1 items-center justify-center gap-2 rounded-full bg-cream px-6 text-sm font-semibold text-ink transition-colors hover:bg-sand">
                <MessageCircle size={17} strokeWidth={1.7} aria-hidden="true" />
                Send on WhatsApp
              </button>
              <button type="submit" value="email" className="inline-flex h-13 flex-1 items-center justify-center gap-2 rounded-full border border-cream/25 px-6 text-sm font-semibold transition-colors hover:bg-cream/10">
                <Mail size={17} strokeWidth={1.7} aria-hidden="true" />
                Send by email
              </button>
            </div>

            <AnimatePresence>
              {sent && (
                <motion.p role="status" className="mt-5 flex items-center gap-2 text-sm text-cream/75" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ ease }}>
                  <Check size={16} className="text-gold" aria-hidden="true" />
                  Your message is ready in {sent}. Press send there and we will reply within a day.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </Interlude>
  )
}
