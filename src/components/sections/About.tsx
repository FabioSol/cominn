import { Handshake, Lightbulb, Lock, BadgeCheck, Zap, Users, type LucideIcon } from "lucide-react"
import { CominnLogoFullColor } from "../svg/CominnLogo"

const values: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Handshake, title: "Servicio", desc: "Satisfacción plena y oportuna" },
  { icon: Lightbulb, title: "Innovación", desc: "Investigación y mejora constante" },
  { icon: Lock, title: "Lealtad", desc: "Relaciones a largo plazo" },
  { icon: BadgeCheck, title: "Honestidad", desc: "Principios y valores éticos" },
  { icon: Zap, title: "Productividad", desc: "Eficiencia en tiempo y recursos" },
  { icon: Users, title: "Trabajo en equipo", desc: "Colaboración integral" },
]

export function About() {
  return (
    <section id="nosotros" className="py-[120px] px-6 max-md:py-20 max-md:px-4 bg-white">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <div className="text-accent text-sm font-semibold uppercase tracking-[0.08em]">Sobre nosotros</div>
          <h2 className="text-[40px] max-md:text-[32px] font-extrabold text-g900 leading-[1.15] my-4 mb-6 tracking-tight">
            Más de una década impulsando la evolución digital
          </h2>
          <p className="text-g500 text-base leading-relaxed mb-6">
            Desde 2011, somos una empresa mexicana de consultoría y servicios de TI. Nuestras soluciones trascienden las restricciones de ubicación geográfica, infraestructura y personal, mejorando la disponibilidad de la información vital de tu empresa.
          </p>
          <p className="text-g500 text-base leading-relaxed mb-6">
            Nuestros consultores cuentan con más de diez años de experiencia y están siempre disponibles para escuchar y atender tus requerimientos.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            {values.map((v) => (
              <div
                key={v.title}
                className="p-5 bg-g50 rounded-xl border border-g200 transition-all hover:border-accent hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)]"
              >
                <v.icon className="text-accent mb-2" size={20} />
                <h4 className="font-bold text-g800 text-sm mb-1">{v.title}</h4>
                <span className="text-g500 text-xs leading-relaxed">{v.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="bg-white rounded-3xl p-10 px-8 border border-g200 text-center mb-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
            <CominnLogoFullColor />
          </div>
          <div
            className="rounded-[20px] p-10 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #0A1628, #1B3A5C)" }}
          >
            <div
              className="absolute -top-10 -right-10 w-[200px] h-[200px] rounded-full"
              style={{ background: "radial-gradient(circle, rgba(0,212,170,0.12) 0%, transparent 70%)" }}
            />
            <div className="relative z-[1]">
              <h4 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-accent-light mb-2.5">Nuestra Misión</h4>
              <p className="text-white/80 text-sm leading-relaxed">
                Ofrecer soluciones innovadoras en TI, logrando el impacto que deseas a través de nuestra variedad de productos y soluciones, garantizando tu satisfacción total.
              </p>
              <div className="border-t border-white/10 pt-6 mt-7">
                <h4 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-cyan mb-2.5">Nuestra Visión</h4>
                <p className="text-white/80 text-sm leading-relaxed">
                  Ser empresa líder en soluciones de comunicación en TI, con empleados altamente calificados para ofrecer soluciones satisfactorias a nuestros clientes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
