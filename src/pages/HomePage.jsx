import { useRef } from 'react'
import BeforeAfter from '../components/BeforeAfter'
import Chapter from '../components/Chapter'
import CtaBand from '../components/CtaBand'
import DayIntro from '../components/DayIntro'
import DayTimeline from '../components/DayTimeline'
import EventsPreview from '../components/EventsPreview'
import GoodToKnow from '../components/GoodToKnow'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import Sky from '../components/Sky'
import Tomorrow from '../components/Tomorrow'
import { chapters } from '../content/site'
import usePageMeta from '../hooks/usePageMeta'

const [morning, midday, afternoon, evening, night] = chapters

export default function HomePage() {
  const story = useRef(null)
  usePageMeta()

  return (
    <>
      {/* The story: one day, from sunrise to the next sunrise, under a single moving sky. */}
      <div ref={story} className="relative">
        <Sky storyRef={story} />
        <Hero />
        <DayIntro />
        <Chapter chapter={morning} />
        <BeforeAfter />
        <Chapter chapter={midday} />
        <Chapter chapter={afternoon} />
        <Chapter chapter={evening} />
        <Chapter chapter={night} />
        <DayTimeline />
        <Tomorrow />
      </div>

      {/* The essentials, each with a link to the page that has the full detail. */}
      <EventsPreview />
      <HowItWorks />
      <GoodToKnow />
      <CtaBand from="apricot" />
    </>
  )
}
