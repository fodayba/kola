import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const page = {
  tone: 'dark',
  moment: 'Lost',
  icon: 'moonStar',
  sky: '#10133a',
  sun: null,
  kicker: 'Page not found',
  title: 'This page wandered off.',
  body: 'The link may be old or mistyped. Let’s get you back to the celebration.',
}

export default function NotFoundPage() {
  return (
    <PageHero page={page}>
      <Link to="/" className="group mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-cream px-6 text-sm font-semibold text-ink">
        <ArrowLeft size={16} strokeWidth={1.8} className="transition-transform group-hover:-translate-x-1" aria-hidden="true" />
        Back to the homepage
      </Link>
    </PageHero>
  )
}
