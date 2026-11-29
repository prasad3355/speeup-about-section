import { useEffect } from 'react'
import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AppShowcase from './components/AppShowcase'
import DeliveryJourney from './components/DeliveryJourney'
import OurStory from './components/OurStory'
import Team from './components/Team'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    // Support direct anchor loading and refresh at hashes like /#how-it-works
    if (window.location.hash) {
      const id = window.location.hash.slice(1)
      const element = document.getElementById(id)
      if (element) {
        // Small delay to ensure layout and images have registered dimensions
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#F7F5EE]">
      <Navbar />
      <main>
        <Hero />
        <AppShowcase />
        <DeliveryJourney />
        <OurStory />
        <Team />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
