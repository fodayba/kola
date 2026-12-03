import { useEffect } from 'react'
import { brand } from '../content/site'

// Sets the browser tab title and the sky colour the header tints itself with.
export default function usePageMeta(title, sky) {
  useEffect(() => {
    document.title = title ? `${title} · ${brand.fullName}` : `${brand.fullName} · ${brand.tagline}`
    if (sky) document.documentElement.style.setProperty('--sky', sky)
  }, [title, sky])
}
