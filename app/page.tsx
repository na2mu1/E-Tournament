import dynamic from 'next/dynamic'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/FeatureSection'
import Pricing from '../components/Pricing'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'

export default function Page(){
  return (
    <main className="min-h-screen text-white">
      <Navbar />
      <Hero />
      <section className="max-w-7xl mx-auto px-6 py-20">
        <Features />
      </section>
      <section className="max-w-6xl mx-auto px-6 py-20">
        <Pricing />
      </section>
      <section className="max-w-4xl mx-auto px-6 py-20">
        <Testimonials />
      </section>
      <section className="max-w-3xl mx-auto px-6 py-20">
        <FAQ />
      </section>
      <Footer />
    </main>
  )
}
