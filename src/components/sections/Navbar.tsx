import { useEffect, useState } from "react"
import { CominnLogoSmall } from "../svg/CominnLogo"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("inicio")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = ["contacto", "clientes", "servicios", "nosotros", "inicio"]
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < 200) {
          setActiveSection(id)
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const links = [
    { href: "#inicio", label: "Inicio" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#servicios", label: "Servicios" },
    { href: "#clientes", label: "Clientes" },
    { href: "#contacto", label: "Contacto" },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[999] bg-white/97 backdrop-blur-[20px] border-b border-g200 transition-all duration-400 ${scrolled ? "shadow-[0_1px_12px_rgba(0,0,0,0.06)]" : ""}`}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between h-[72px] px-6">
        <a href="#inicio" className="flex items-center gap-2.5 text-[17px] font-extrabold text-g900 tracking-tight">
          <CominnLogoSmall />
          COMINN
        </a>
        <div className="flex gap-7 items-center">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`hidden md:inline text-sm font-medium transition-colors pb-1 border-b-2 ${
                activeSection === link.href.slice(1)
                  ? "text-accent border-accent font-semibold"
                  : "text-g600 border-transparent hover:text-accent hover:border-accent"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-[10px] text-sm font-semibold bg-gradient-to-br from-accent to-accent-light text-white shadow-[0_4px_20px_rgba(46,139,192,0.3)] hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(46,139,192,0.45)] transition-all"
          >
            Cotizar ahora
          </a>
        </div>
      </div>
    </nav>
  )
}
