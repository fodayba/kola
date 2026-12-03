import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { brand, navigation } from '../content/site'
import { colors } from '../theme'
import { GaraMark } from './Gara'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer data-moment="Goodnight" data-tone="dark" data-icon="moon" data-sky="#0f1230" className="border-t border-cream/10 bg-night text-cream">
      <div className="shell grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-4">
            <GaraMark className="h-14 w-14" ring={colors.cream} />
            <p className="display text-[clamp(4rem,10vw,7.5rem)] leading-[0.85]">{brand.name}</p>
          </div>
          <p className="mt-5 text-lg text-cream/60">{brand.tagline}</p>
        </div>
        <nav className="lg:col-span-3" aria-label="Footer">
          <ul className="space-y-3 text-[15px]">
            {navigation.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-cream/70 transition-colors hover:text-cream">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-3 text-[15px] text-cream/70 lg:col-span-3">
          <p><a href={`mailto:${brand.email}`} className="hover:text-cream">{brand.email}</a></p>
          <p><a href={`tel:${brand.phoneHref}`} className="hover:text-cream">{brand.phoneDisplay}</a></p>
          {brand.instagram && (
            <p><a href={brand.instagram} target="_blank" rel="noreferrer" className="hover:text-cream">Instagram</a></p>
          )}
          <p>{brand.city}</p>
        </div>
      </div>
      <div className="shell flex flex-col gap-4 border-t border-cream/10 py-8 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© {YEAR} {brand.fullName}. Placeholder photography from Pexels and Unsplash.</p>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-2 self-start font-medium text-cream/70 hover:text-cream">
          Back to top
          <ArrowUp size={14} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
    </footer>
  )
}
