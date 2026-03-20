import { Navbar } from "./components/sections/Navbar"
import { Hero } from "./components/sections/Hero"
import { About } from "./components/sections/About"
import { Services } from "./components/sections/Services"
import { Differentiators } from "./components/sections/Differentiators"
import { Process } from "./components/sections/Process"
import { Clients } from "./components/sections/Clients"
import { Cta } from "./components/sections/Cta"
import { Contact } from "./components/sections/Contact"
import { Footer } from "./components/sections/Footer"
import { WhatsAppFloat } from "./components/sections/WhatsAppFloat"

function App() {
  const startDate = new Date("2026-03-20T00:00:00")
  const now = new Date()
  const daysPassed = Math.max(0, Math.floor((now.getTime() - startDate.getTime()) / 86_400_000))
  const opacity = Math.max(0, 1 - daysPassed * 0.02)

  return (
    <div style={{ opacity }}>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Differentiators />
      <Process />
      <Clients />
      <Cta />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default App
