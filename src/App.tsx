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
