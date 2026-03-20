import { Marquee } from "@/components/ui/marquee"

import cinepolisLogo from "@/assets/clients/Cinepolis.svg"
import penolesLogo from "@/assets/clients/Penoles.png"
import polyLogo from "@/assets/clients/Poly_Inc.png"
import tireExpressLogo from "@/assets/clients/TIRE_EXPRESS.png"
import goodyearLogo from "@/assets/clients/goodyear.svg"
import proCreditLogo from "@/assets/clients/pro_credit.png"

import microsoftLogo from "@/assets/partners/microsoft.png"
import fortinetLogo from "@/assets/partners/fortinet.svg"
import lenovoLogo from "@/assets/partners/lenovo.png"
import hpLogo from "@/assets/partners/hp.png"
import ciscoLogo from "@/assets/partners/cisco.png"
import dellLogo from "@/assets/partners/dell.png"
import vmwareLogo from "@/assets/partners/vmware.png"
import crowdstrikeLogo from "@/assets/partners/CrowdStrike.png"
import dlinkLogo from "@/assets/partners/d-link.png"
import panduitLogo from "@/assets/partners/panduit.png"
import beldenLogo from "@/assets/partners/belden.svg"
import veeamLogo from "@/assets/partners/veeam.png"
import linksysLogo from "@/assets/partners/linksys.png"
import arubaLogo from "@/assets/partners/aruba.png"
import checkpointLogo from "@/assets/partners/Check-Point.png"
import adataLogo from "@/assets/partners/adata.png"

const clients = [
  { name: "Cinépolis", logo: cinepolisLogo },
  { name: "Peñoles", logo: penolesLogo },
  { name: "Poly", logo: polyLogo },
  { name: "Tire Express", logo: tireExpressLogo },
  { name: "Goodyear", logo: goodyearLogo },
  { name: "Pro Credit", logo: proCreditLogo },
]

const partners: { name: string; logo: string | null }[] = [
  { name: "Microsoft", logo: microsoftLogo },
  { name: "Fortinet", logo: fortinetLogo },
  { name: "Lenovo", logo: lenovoLogo },
  { name: "HP", logo: hpLogo },
  { name: "Cisco", logo: ciscoLogo },
  { name: "Dell", logo: dellLogo },
  { name: "VMware", logo: vmwareLogo },
  { name: "CrowdStrike", logo: crowdstrikeLogo },
  { name: "D-Link", logo: dlinkLogo },
  { name: "Panduit", logo: panduitLogo },
  { name: "Belden", logo: beldenLogo },
  { name: "Veeam", logo: veeamLogo },
  { name: "Linksys", logo: linksysLogo },
  { name: "Check Point", logo: checkpointLogo },
  { name: "Aruba", logo: arubaLogo },
  { name: "ADATA", logo: adataLogo },
]

export function Clients() {
  return (
    <section id="clientes" className="py-[120px] max-md:py-20 bg-g50 overflow-hidden">
      <div className="text-center max-w-[640px] mx-auto mb-16">
        <div className="text-accent text-sm font-semibold uppercase tracking-[0.08em]">Experiencia</div>
        <h2 className="text-[32px] max-md:text-[26px] font-extrabold leading-[1.15] mt-4 tracking-tight">
          Lo que nos distingue es la experiencia de nuestra gente,
          sumamos años de experiencia en cuentas como:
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
