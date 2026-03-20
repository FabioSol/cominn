import { ArrowRight } from "lucide-react"
import { CominnLogoFullWhite } from "../svg/CominnLogo"
import heroBg from "@/assets/backgrounds/hero.jpg"

const stats = [
  { num: "9x", label: "Más rápida implementación" },
  { num: "50%", label: "Reducción en costos de TI" },
  { num: "7x", label: "Menos complejidad" },
]

export function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center relative overflow-hidden pt-[120px] pb-20 px-6"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      {/* Dark overlay to keep text readable */}
      <div className="absolute inset-0 bg-primary/85" />
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Glows */}
      <div className="absolute top-[5%] right-0 w-[600px] h-[600px] rounded-full blur-[60px]" style={{ background: "radial-gradient(circle, rgba(46,139,192,0.12) 0%, transparent 70%)" }} />
      <div className="absolute bottom-[5%] left-[5%] w-[400px] h-[400px] rounded-full blur-[50px]" style={{ background: "radial-gradient(circle, rgba(0,212,170,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-[1200px] mx-auto w-full relative z-[1] grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-15 items-center">
        <div className="text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/12 rounded-full border border-accent/20 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan animate-[blink_2s_infinite]" />
            <span className="text-accent-light text-[13px] font-medium">+13 años transformando empresas en México</span>
          </div>

          <h1 className="text-[clamp(36px,5vw,60px)] font-extrabold text-white leading-[1.08] tracking-tight mb-6">
            Evoluciona tu infraestructura de TI{" "}
            <em className="not-italic bg-gradient-to-br from-accent-light to-cyan bg-clip-text text-transparent">
              al ritmo de tu negocio
            </em>
          </h1>

          <p className="text-lg text-g400 leading-relaxed mb-10 max-w-[560px] mx-auto lg:mx-0">
            Consultoría y servicios de TI con implementaciones 9x más rápidas, costos accesibles y soporte incluido. Soluciones que ningún otro proveedor maneja.
          </p>

          <div className="flex gap-4 flex-wrap justify-center lg:justify-start">
            <a
              href="#contacto"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-base font-semibold bg-gradient-to-br from-accent to-accent-light text-white shadow-[0_4px_20px_rgba(46,139,192,0.3)] hover:-translate-y-[3px] hover:shadow-[0_12px_35px_rgba(46,139,192,0.45)] transition-all"
            >
              Solicitar cotización <ArrowRight size={16} />
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-base font-semibold bg-white/[0.06] text-white border border-white/12 hover:bg-white/12 hover:border-white/25 hover:-translate-y-0.5 transition-all"
            >
              Ver servicios
            </a>
          </div>

          <div className="flex gap-12 mt-16 flex-wrap justify-center lg:justify-start max-md:gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-extrabold bg-gradient-to-br from-accent-light to-cyan bg-clip-text text-transparent">{s.num}</div>
                <div className="text-g400 text-[13px] mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="p-12 px-8 flex justify-center">
            <CominnLogoFullWhite width={420} height={330} />
          </div>
        </div>
      </div>
    </section>
  )
}
