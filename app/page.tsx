import HeroSection from '@/components/hero-section'
import CountriesSection from '@/components/countries-section'
import UniversitiesPreviewSection from '@/components/universities-preview'
import TimelineSection from '@/components/timeline-section'
import TestimonialsSection from '@/components/testimonials-section'
import DocumentsSection from '@/components/documents-section'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <CountriesSection />
      <UniversitiesPreviewSection />
      <TimelineSection />
      <TestimonialsSection />
      <DocumentsSection />
    </main>
  )
}
