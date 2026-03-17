import { Mail } from "lucide-react"
import { CominnLogoFullWhite } from "../svg/CominnLogo"

export function Cta() {
  return (
    <section
      className="py-[120px] px-6 max-md:py-20 max-md:px-4 relative overflow-hidden"
      style={{ background: "linear-gradient(165deg, #0A1628, #0D2137)" }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[60px]"
        style={{ background: "radial-gradient(circle, rgba(46,139,192,0.1) 0%, transparent 70%)" }}
      />
      <div className="max-w-[720px] mx-auto text-center relative z-[1]">
        <div className="mb-8">
          <CominnLogoFullWhite width={180} height={140} />
        </div>
        <h2 className="text-[44px] max-md:text-[32px] font-extrabold text-white leading-[1.15] mb-6 tracking-tight">
          ¿Listo para evolucionar tu infraestructura?
        </h2>
        <p className="text-g400 text-lg leading-relaxed mb-10">
          Contáctanos hoy y descubre cómo podemos optimizar tu operación con soluciones de TI accesibles, rápidas y con soporte incluido.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="https://wa.me/523313278813"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-base font-semibold bg-[#25D366] text-white shadow-[0_4px_15px_rgba(37,211,102,0.25)] hover:bg-[#20C05C] hover:-translate-y-[3px] hover:shadow-[0_12px_30px_rgba(37,211,102,0.4)] transition-all"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp directo
          </a>
          <a
            href="mailto:contacto@cominn.mx"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-base font-semibold bg-white/[0.06] text-white border border-white/12 hover:bg-white/12 hover:border-white/25 hover:-translate-y-0.5 transition-all"
          >
            <Mail size={18} />
            Enviar correo
          </a>
        </div>
      </div>
    </section>
  )
}
