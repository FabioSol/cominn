const clients = [
  { name: "CARSO", style: "text-xl font-extrabold text-[#334155] uppercase" },
  { name: "cinépolis", style: "text-xl text-[#1B3568]" },
  { name: "Ferromex", style: "text-base font-extrabold text-[#C41E3A] uppercase" },
  { name: "CHIVAS TV", style: "text-[15px] font-extrabold text-[#CD2027] uppercase" },
  { name: "La Jornada", style: "text-[17px] text-[#B22222]" },
  { name: "grupo djr", style: "text-[15px] text-g600" },
  { name: "poly", style: "text-lg font-extrabold text-[#E4572E] uppercase" },
  { name: "GRUPO VEGUSA", style: "text-[13px] font-extrabold text-g600 uppercase" },
  { name: "MAGNUM", style: "text-base font-extrabold text-g600 uppercase" },
  { name: "adesa", style: "text-[17px] text-[#2E86AB]" },
]

const partners = [
  "Microsoft", "Fortinet", "Lenovo", "HP", "Cisco", "Dell", "VMware", "Red Hat",
  "D-Link", "Panduit", "Belden", "Veeam", "Linksys", "Tripp-Lite", "Double-Take", "ADATA",
]

export function Clients() {
  return (
    <section id="clientes" className="py-[120px] px-6 max-md:py-20 max-md:px-4 bg-g50">
      <div className="text-center max-w-[640px] mx-auto mb-16">
        <div className="text-accent text-sm font-semibold uppercase tracking-[0.08em]">Experiencia</div>
        <h2 className="text-[40px] max-md:text-[32px] font-extrabold leading-[1.15] mt-4 tracking-tight">
          Empresas que confían en nosotros
        </h2>
      </div>

      <div className="max-w-[1200px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-14">
        {clients.map((c) => (
          <div
            key={c.name}
            className={`py-5 px-8 bg-g50 rounded-xl border border-g200 font-bold transition-all hover:bg-white hover:border-accent hover:text-accent hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] flex items-center justify-center min-h-[60px] text-center ${c.style}`}
          >
            {c.name}
          </div>
        ))}
      </div>

      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-5 py-1.5 bg-white rounded-full border border-g200 text-g400 text-[13px] font-semibold uppercase tracking-[0.1em]">
          Aliados de negocio
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2.5 max-w-[1200px] mx-auto">
        {partners.map((p) => (
          <div
            key={p}
            className="py-2.5 px-5 bg-white rounded-lg border border-g200 text-g500 text-[13px] font-semibold transition-all hover:bg-accent/[0.08] hover:border-accent hover:text-accent hover:scale-105"
          >
            {p}
          </div>
        ))}
      </div>
    </section>
  )
}
