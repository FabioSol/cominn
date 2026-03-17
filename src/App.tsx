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
  return (
    <>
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
    </>
  )
}

export default App
