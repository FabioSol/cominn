import { Marquee } from "@/components/ui/marquee"

import carsoLogo from "@/assets/clients/carso.png"
import cinepolisLogo from "@/assets/clients/Cinepolis.svg"
import ferromexLogo from "@/assets/clients/ferromex.png"
import chivastvLogo from "@/assets/clients/chivastv.png"
import laJornadaLogo from "@/assets/clients/la-jornada.png"
import grupoDjrLogo from "@/assets/clients/grupo-djr.jpg"
import polyLogo from "@/assets/clients/Poly.png"
import vegusaLogo from "@/assets/clients/vegusa.png"
import adesaLogo from "@/assets/clients/adesa.png"

import microsoftLogo from "@/assets/partners/microsoft.png"
import fortinetLogo from "@/assets/partners/fortinet.svg"
import lenovoLogo from "@/assets/partners/lenovo.png"
import hpLogo from "@/assets/partners/hp.png"
import ciscoLogo from "@/assets/partners/cisco.png"
import dellLogo from "@/assets/partners/dell.png"
import vmwareLogo from "@/assets/partners/vmware.png"
import redHatLogo from "@/assets/partners/red-hat.png"
import dlinkLogo from "@/assets/partners/d-link.png"
import panduitLogo from "@/assets/partners/panduit.png"
import beldenLogo from "@/assets/partners/belden.svg"
import veeamLogo from "@/assets/partners/veeam.png"
import linksysLogo from "@/assets/partners/linksys.png"
import trippLiteLogo from "@/assets/partners/tripp-lite.png"
import adataLogo from "@/assets/partners/adata.png"

const clients = [
  { name: "CARSO", logo: carsoLogo },
  { name: "Cinépolis", logo: cinepolisLogo },
  { name: "Ferromex", logo: ferromexLogo },
  { name: "CHIVAS TV", logo: chivastvLogo },
  { name: "La Jornada", logo: laJornadaLogo },
  { name: "Grupo DJR", logo: grupoDjrLogo },
  { name: "Poly", logo: polyLogo },
  { name: "GRUPO VEGUSA", logo: vegusaLogo },
  { name: "MAGNUM", logo: null },
  { name: "Adesa", logo: adesaLogo },
]

const partners: { name: string; logo: string | null }[] = [
  { name: "Microsoft", logo: microsoftLogo },
  { name: "Fortinet", logo: fortinetLogo },
  { name: "Lenovo", logo: lenovoLogo },
  { name: "HP", logo: hpLogo },
  { name: "Cisco", logo: ciscoLogo },
  { name: "Dell", logo: dellLogo },
  { name: "VMware", logo: vmwareLogo },
  { name: "Red Hat", logo: redHatLogo },
  { name: "D-Link", logo: dlinkLogo },
  { name: "Panduit", logo: panduitLogo },
  { name: "Belden", logo: beldenLogo },
  { name: "Veeam", logo: veeamLogo },
  { name: "Linksys", logo: linksysLogo },
  { name: "Tripp-Lite", logo: trippLiteLogo },
  { name: "Double-Take", logo: null },
  { name: "ADATA", logo: adataLogo },
]

export function Clients() {
  return (
    <section id="clientes" className="py-[120px] max-md:py-20 bg-g50 overflow-hidden">
      <div className="text-center max-w-[640px] mx-auto mb-16">
        <div className="text-accent text-sm font-semibold uppercase tracking-[0.08em]">Experiencia</div>
        <h2 className="text-[40px] max-md:text-[32px] font-extrabold leading-[1.15] mt-4 tracking-tight">
          Empresas que confían en nosotros
        </h2>
      </div>

      <div className="mb-14">
        <Marquee pauseOnHover className="[--duration:30s] [--gap:2rem]">
          {clients.map((c) => (
            <div
              key={c.name}
              className="flex items-center justify-center h-20 w-40 rounded-xl bg-white border border-g200 px-6 transition-all hover:border-accent hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)]"
            >
              {c.logo ? (
                <img src={c.logo} alt={c.name} className="max-h-12 max-w-[120px] object-contain" />
              ) : (
                <span className="text-base font-extrabold text-g600 uppercase">{c.name}</span>
              )}
            </div>
          ))}
        </Marquee>
      </div>

      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-5 py-1.5 bg-white rounded-full border border-g200 text-g400 text-[13px] font-semibold uppercase tracking-[0.1em]">
          Aliados de negocio
        </div>
      </div>

      <div>
        <Marquee reverse pauseOnHover className="[--duration:35s] [--gap:2rem]">
          {partners.map((p) => (
            <div
              key={p.name}
              className="flex items-center justify-center h-16 w-36 rounded-xl bg-white border border-g200 px-5 transition-all hover:border-accent hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)]"
            >
              {p.logo ? (
                <img src={p.logo} alt={p.name} className="max-h-10 max-w-[100px] object-contain" />
              ) : (
                <span className="text-[13px] font-semibold text-g500">{p.name}</span>
              )}
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
