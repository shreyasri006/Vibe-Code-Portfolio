import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { ExperienceTimeline } from '@/components/ExperienceTimeline'
import { Projects } from '@/components/Projects'
import { InfiniteSkills } from '@/components/InfiniteSkills'
import { Education } from '@/components/Education'
import { Certifications } from '@/components/Certifications'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { Suspense } from 'react'

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0a0a0a]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#00D9FF]"></div>
    </div>
  )
}

export default function Home() {
  return (
    <ErrorBoundary>
      <Navigation />
      <main className="min-h-screen bg-[#0a0a0a]">
        <div id="home" />
        <Suspense fallback={<LoadingFallback />}>
          <Hero />
        </Suspense>
        <div id="experience" />
        <Suspense fallback={null}>
          <ExperienceTimeline />
        </Suspense>
        <div id="projects" />
        <Suspense fallback={null}>
          <Projects />
        </Suspense>
        <div id="skills" />
        <Suspense fallback={null}>
          <InfiniteSkills />
        </Suspense>
        <div id="education" />
        <Suspense fallback={null}>
          <Education />
        </Suspense>
        <Suspense fallback={null}>
          <Certifications />
        </Suspense>
        <div id="contact" />
        <Suspense fallback={null}>
          <Contact />
        </Suspense>
        <Footer />
      </main>
    </ErrorBoundary>
  )
}
