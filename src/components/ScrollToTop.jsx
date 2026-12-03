import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// New pages start at the top; links with a #section scroll to that section.
// Pages load on demand, so wait for the section to appear before scrolling.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return undefined
    }

    const id = decodeURIComponent(hash.slice(1))
    let attempts = 0
    let timer
    const tryScroll = () => {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      if (attempts === 0) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      attempts += 1
      if (attempts < 40) timer = window.setTimeout(tryScroll, 50)
    }
    timer = window.setTimeout(tryScroll, 60)
    return () => window.clearTimeout(timer)
  }, [pathname, hash])

  return null
}
