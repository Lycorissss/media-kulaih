import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero'
import ProblemsSection from '@/components/problems'
import ServicesSection from '@/components/services'
import WorkflowSection from '@/components/workflow'
import TestimonialsSection from '@/components/testimonials'
import Footer from '@/components/footer'

export default function Page() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ProblemsSection />
      <ServicesSection />
      <WorkflowSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
