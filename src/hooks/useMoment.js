import { useEffect, useState } from 'react'

const initial = { moment: 'Sunrise', tone: 'light', icon: 'sunrise', sky: '' }

// Tracks which part of the night is under the header, so the navigation
// and the time-of-night indicator can follow the story.
export default function useMoment(key) {
  const [state, setState] = useState(initial)

  useEffect(() => {
    const sections = [...document.querySelectorAll('[data-moment]')]
    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const { moment, tone, icon, sky = '' } = entry.target.dataset
          setState((current) =>
            current.moment === moment && current.tone === tone && current.sky === sky
              ? current
              : { moment, tone, icon, sky },
          )
        })
      },
      { rootMargin: '0px 0px -90% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [key])

  return state
}
