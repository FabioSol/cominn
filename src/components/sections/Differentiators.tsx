const diffs = [
  { num: "9x", title: "Implementación más rápida", desc: "Soluciones en marcha en una fracción del tiempo." },
  { num: "7x", title: "Menos complejidad", desc: "Simplificamos tu ecosistema tecnológico." },
  { num: "50%+", title: "Reducción mano de obra TI", desc: "Optimizamos tus recursos humanos." },
  { num: "∞", title: "Soporte incluido", desc: "Soporte y gestión sin costo extra." },
]

export function Differentiators() {
  return (
    <section
      className="py-[120px] px-6 max-md:py-20 max-md:px-4"
      style={{ background: "linear-gradient(165deg, #0A1628, #0D2137)" }}
    >
      <div className="text-center max-w-[640px] mx-auto mb-16">
        <div className="text-cyan text-sm font-semibold uppercase tracking-[0.08em]">¿Por qué COMINN?</div>
        <h2 className="text-[40px] max-md:text-[32px] font-extrabold text-white leading-[1.15] mt-4 mb-5 tracking-tight">
          Resultados que hablan por sí solos
        </h2>
        <p className="text-g400 text-base leading-relaxed">
          Costos accesibles e implementaciones rápidas que ningún otro proveedor maneja.
        </p>
      </div>
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {diffs.map((d) => (
          <div
            key={d.title}
            className="group bg-white/[0.03] rounded-2xl p-8 border border-white/[0.06] text-center transition-all duration-400 hover:bg-white/[0.08] hover:border-accent/40 hover:-translate-y-1 hover:scale-[1.02]"
          >
            <div className="text-[44px] font-extrabold bg-gradient-to-br from-accent-light to-cyan bg-clip-text text-transparent mb-4 transition-transform group-hover:scale-110">
              {d.num}
            </div>
            <h3 className="text-base font-bold text-white mb-3">{d.title}</h3>
            <p className="text-g400 text-sm leading-relaxed">{d.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
