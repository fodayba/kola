import { Moon, MoonStar, Sun, Sunrise, Sunset } from 'lucide-react'

const icons = { sun: Sun, sunset: Sunset, sunrise: Sunrise, moon: Moon, moonStar: MoonStar }

export default function MomentIcon({ name, size = 16, className = '' }) {
  const Icon = icons[name] ?? Sun
  return <Icon size={size} strokeWidth={1.6} className={className} aria-hidden="true" />
}
