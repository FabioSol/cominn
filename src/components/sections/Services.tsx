import { Monitor, Rocket, ShieldCheck, Globe, Radio, Lock, type LucideIcon } from "lucide-react"
import servicesBg from "@/assets/backgrounds/services.jpg"

const services: { icon: LucideIcon; title: string; desc: string; items: string[] }[] = [
  {
    icon: Monitor,
    title: "Soluciones de TI",
    desc: "Soluciones avanzadas que garantizan la actualización y competitividad de tu empresa.",
    items: ["Servidores (HPE, Dell, IBM)", "Virtualización (VMware, Citrix)", "Nubes privadas", "Desktop & Workstation"],
  },
  {
    icon: Rocket,
    title: "Innovación Digital",
    desc: "Herramientas y estrategias de innovación para impulsar tu organización.",
    items: ["Transformación digital", "Consultoría estratégica", "Optimización de procesos", "Metodologías avanzadas"],
  },
  {
    icon: ShieldCheck,
    title: "Infraestructura & Soporte",
    desc: "Diseño, implementación y soporte integral de la infraestructura de TI.",
    items: ["Soporte multinivel 24/7", "Atención remota y en sitio", "Helpdesk dedicado", "Cobertura nacional"],
  },
  {
    icon: Globe,
    title: "Redes & Comunicaciones",
    desc: "Conectividad, WiFi empresarial y comunicaciones unificadas.",
    items: ["WiFi empresarial", "Cableado estructurado", "Videoconferencia", "Contact Centers"],
  },
  {
    icon: Radio,
    title: "IoT & Telecomunicaciones",
    desc: "Consultoría en Internet de las Cosas y telecomunicación corporativa.",
    items: ["Consultoría IoT", "Marcación corta", "Comunicaciones punto a punto", "Reducción costos Telecom"],
  },
  {
    icon: Lock,
    title: "Seguridad & Gestión",
    desc: "Protección integral con las mejores prácticas del mercado.",
    items: ["Auditoría de redes", "Gestión de proyectos", "Confidencialidad de datos", "SOC administrado", "Análisis de postura en ciberseguridad"],
  },
]

export function Services() {
  return (
    <section id="servicios" className="py-[120px] px-6 max-md:py-20 max-md:px-4 relative overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${servicesBg})` }}
      />
      {/* Light overlay to keep cards readable */}
      <div className="absolute inset-0 bg-g50/60" />
      <div className="text-center max-w-[640px] mx-auto mb-16 relative z-[1]">
        <div className="text-accent text-sm font-semibold uppercase tracking-[0.08em]">Servicios</div>
        <h2 className="text-[40px] max-md:text-[32px] font-extrabold leading-[1.15] mt-4 mb-5 tracking-tight">
          Soluciones personalizadas para tus necesidades
        </h2>
        <p className="text-g500 text-base leading-relaxed">
          Cubrimos gran parte del ciclo de vida de la tecnología de información.
        </p>
      </div>
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-[1]">
        {services.map((svc) => (
          <div
            key={svc.title}
            className="group bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-g200 transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(0,0,0,0.1)]"
          >
            <svc.icon className="text-accent mb-4 inline-block transition-transform group-hover:scale-[1.15]" size={36} />
            <h3 className="text-lg font-bold text-g900 mb-3">{svc.title}</h3>
            <p className="text-g500 text-sm leading-relaxed mb-5">{svc.desc}</p>
            {svc.items.map((item) => (
              <div key={item} className="flex items-center gap-2 text-g600 text-[13px] mb-2">
                <div className="w-[5px] h-[5px] rounded-full bg-accent shrink-0 transition-colors group-hover:bg-cyan" />
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
