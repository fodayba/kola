import { useEffect, useState } from 'react'

const initial = { moment: 'Sunrise', tone: 'light', icon: 'sunrise', sky: '' }

// Tracks which section is under the header, so the navigation and the
// time-of-day indicator follow the page. Pages load on demand, so new
// sections are picked up as they appear.
export default function useMoment(key) {
  const [state, setState] = useState(initial)

  useEffect(() => {
    const observed = new WeakSet()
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

    const scan = () => {
      document.querySelectorAll('[data-moment]').forEach((section) => {
        if (observed.has(section)) return
        observed.add(section)
        observer.observe(section)
      })
    }

    scan()
    const mutations = new MutationObserver(scan)
    mutations.observe(document.body, { childList: true, subtree: true })
    return () => {
      mutations.disconnect()
      observer.disconnect()
    }
  }, [key])

  return state
}
