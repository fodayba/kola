import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import ScrollToTop from './components/ScrollToTop'
import useMoment from './hooks/useMoment'
import HomePage from './pages/HomePage'

const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const EventsPage = lazy(() => import('./pages/EventsPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))

export default function App() {
  const { pathname } = useLocation()
  const moment = useMoment(pathname)

  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-cream px-5 py-3 text-sm font-medium text-ink focus:translate-y-0">
        Skip to content
      </a>
      <ScrollToTop />
      <Header moment={moment} />
      <main id="main">
        <Suspense fallback={<div className="min-h-[100svh] bg-cream" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
