import { useState } from "react"
import { Search, Compass, Zap, ShieldCheck, type LucideIcon } from "lucide-react"

const steps: { icon: LucideIcon; num: string; title: string; desc: string }[] = [
  { icon: Search, num: "01", title: "Diagnóstico", desc: "Escuchamos tus necesidades y analizamos tu infraestructura actual." },
  { icon: Compass, num: "02", title: "Diseño de Solución", desc: "Creamos una propuesta personalizada alineada a tus objetivos." },
  { icon: Zap, num: "03", title: "Implementación", desc: "Ejecutamos la solución 9x más rápido, sin interrumpir operaciones." },
  { icon: ShieldCheck, num: "04", title: "Soporte Continuo", desc: "Soporte multinivel incluido con cobertura nacional." },
]

export function Process() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section className="py-[120px] px-6 max-md:py-20 max-md:px-4 bg-white">
      <div className="text-center max-w-[640px] mx-auto mb-16">
        <div className="text-accent text-sm font-semibold uppercase tracking-[0.08em]">Proceso</div>
        <h2 className="text-[40px] max-md:text-[32px] font-extrabold leading-[1.15] mt-4 tracking-tight">
          Cómo trabajamos
        </h2>
      </div>
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, i) => (
          <button
            key={step.num}
            onClick={() => setActive(i)}
            className={`text-left p-7 rounded-2xl border-2 bg-white transition-all duration-400 ${
              active === i
                ? "border-accent bg-accent/[0.04] -translate-y-1 shadow-[0_12px_30px_rgba(46,139,192,0.12)]"
                : "border-g200 hover:border-accent hover:bg-accent/[0.04] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(46,139,192,0.12)]"
            }`}
          >
            <step.icon className="text-accent mb-3" size={32} />
            <div className={`text-5xl font-black mb-1 transition-colors ${active === i ? "text-accent" : "text-g200"}`}>
              {step.num}
            </div>
            <h3 className="text-[17px] font-bold text-g900 mb-2">{step.title}</h3>
            <p className="text-g500 text-sm leading-relaxed">{step.desc}</p>
          </button>
        ))}
      </div>
    </section>
  )
}
