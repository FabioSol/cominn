import { CominnLogoSmallWhite } from "../svg/CominnLogo"

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#clientes", label: "Clientes" },
  { href: "#contacto", label: "Contacto" },
]

export function Footer() {
  return (
    <footer className="pt-12 pb-8 px-6 bg-primary border-t border-white/[0.06]">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex justify-between items-center pb-8 border-b border-white/[0.06] flex-wrap gap-6 max-md:flex-col max-md:text-center">
          <div className="flex items-center gap-2.5">
            <CominnLogoSmallWhite />
            <div>
              <div className="text-base font-bold text-white">COMINN</div>
              <div className="text-g500 text-xs">Comunicación e Innovación</div>
            </div>
          </div>
          <div className="flex gap-6">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-g400 text-[13px] font-medium transition-colors hover:text-white">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex justify-between items-center pt-6 flex-wrap gap-4 max-md:flex-col max-md:text-center">
          <span className="text-g500 text-[13px]">© 2025 COMINN — Comunicación e Innovación SAS de CV.</span>
          <div>
            <a href="mailto:contacto@cominn.mx" className="text-g500 text-[13px] transition-colors hover:text-cyan">contacto@cominn.mx</a>
            <span className="text-g600 mx-2">|</span>
            <a href="tel:+523335276676" className="text-g500 text-[13px] transition-colors hover:text-cyan">33-3352-7676</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
