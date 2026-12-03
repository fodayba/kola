import { useId } from 'react'
import { colors } from '../theme'

// Gara is Sierra Leone's tie-dyed cloth. It is used tone-on-tone here,
// as a texture you notice on a second look rather than a loud print.
const palettes = {
  indigo: { background: colors.indigo, ink: '#2b3780' },
  night: { background: colors.night, ink: '#1b2050' },
  plum: { background: colors.plum, ink: '#653560' },
}

export default function Gara({ palette = 'indigo', size = 160, className = '' }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const { background, ink } = palettes[palette] ?? palettes.indigo
  const scale = size / 120

  return (
    <svg className={className} aria-hidden="true" focusable="false" width="100%" height="100%">
      <defs>
        <filter id={`bleed-${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="6" />
        </filter>
        <pattern id={`tile-${id}`} width={size} height={size} patternUnits="userSpaceOnUse">
          <g transform={`scale(${scale})`} stroke={ink} fill="none">
            <circle cx="60" cy="60" r="46" strokeWidth="7" />
            <circle cx="60" cy="60" r="34" strokeWidth="2.4" strokeDasharray="0.1 7" strokeLinecap="round" />
            <circle cx="60" cy="60" r="23" strokeWidth="5" />
            <circle cx="60" cy="60" r="9" fill={ink} stroke="none" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={background} />
      <rect width="100%" height="100%" fill={`url(#tile-${id})`} filter={`url(#bleed-${id})`} />
    </svg>
  )
}

export function GaraMark({ className = '', ring = 'currentColor', centre = colors.gold }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="16" fill="none" stroke={ring} strokeWidth="2.6" />
      <circle cx="20" cy="20" r="10.5" fill="none" stroke={ring} strokeWidth="1.8" strokeDasharray="0.1 4.2" strokeLinecap="round" />
      <circle cx="20" cy="20" r="4.5" fill={centre} />
    </svg>
  )
}
