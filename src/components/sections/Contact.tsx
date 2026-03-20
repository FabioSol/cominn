import { useState } from "react"
import { Mail, Phone, Globe, MapPin } from "lucide-react"

const WA_NUMBER = "523313278813"

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  })

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = () => {
    const lines = [
      `Hola, me gustaría solicitar una cotización.`,
      ``,
      `*Nombre:* ${form.name}`,
      form.company && `*Empresa:* ${form.company}`,
      form.email && `*Email:* ${form.email}`,
      form.phone && `*Teléfono:* ${form.phone}`,
      form.message && `\n*Mensaje:*\n${form.message}`,
    ].filter(Boolean).join("\n")

    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines)}`
    window.open(url, "_blank")
  }

  const inputClass = "w-full py-3.5 px-4 rounded-[10px] border-[1.5px] border-g200 text-[15px] outline-none transition-all bg-g50 focus:border-accent focus:bg-white focus:shadow-[0_0_0_3px_rgba(46,139,192,0.1)] font-[inherit]"

  return (
    <section id="contacto" className="py-[120px] px-6 max-md:py-20 max-md:px-4 bg-white">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <div className="text-accent text-sm font-semibold uppercase tracking-[0.08em]">Contacto</div>
          <h2 className="text-[40px] max-md:text-[32px] font-extrabold text-g900 leading-[1.15] my-4 mb-6 tracking-tight">
            Hablemos de tu próximo proyecto
          </h2>
          <p className="text-g500 text-base leading-relaxed mb-10">
            Estamos listos para escuchar tus necesidades y diseñar la solución perfecta.
          </p>

          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-12 rounded-xl bg-g50 flex items-center justify-center border border-g200"><Mail className="text-accent" size={20} /></div>
            <div>
              <div className="text-xs text-g400 font-medium">Email</div>
              <div className="text-[15px] text-g800 font-semibold">contacto@cominn.mx</div>
            </div>
          </div>
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-12 rounded-xl bg-g50 flex items-center justify-center border border-g200"><Phone className="text-accent" size={20} /></div>
            <div>
              <div className="text-xs text-g400 font-medium">Teléfono</div>
              <div className="text-[15px] text-g800 font-semibold">33-3352-7676</div>
            </div>
          </div>
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-12 rounded-xl bg-g50 flex items-center justify-center border border-g200"><Globe className="text-accent" size={20} /></div>
            <div>
              <div className="text-xs text-g400 font-medium">Web</div>
              <div className="text-[15px] text-g800 font-semibold">www.cominn.mx</div>
            </div>
          </div>

          <div className="mt-8 p-6 bg-g50 rounded-2xl border border-g200">
            <h4 className="font-bold text-g800 text-sm mb-4 flex items-center gap-2"><MapPin className="text-accent" size={16} /> Oficinas</h4>
            <p className="text-g500 text-[13px] leading-relaxed mb-3">
              <strong className="text-g700">Jalisco:</strong> Padre Xavier Scheifler 759, Parques del Bosque, 45609, Tlaquepaque.
            </p>
            <p className="text-g500 text-[13px] leading-relaxed">
              <strong className="text-g700">CDMX:</strong> Campo Cobo 43, San Antonio, 02720, Azcapotzalco.
            </p>
          </div>
        </div>

        <div>
          <div className="bg-g50 rounded-[20px] p-10 border border-g200">
            <h3 className="text-xl font-bold text-g900 mb-6">Solicita tu cotización</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <input className={inputClass} placeholder="Nombre completo" value={form.name} onChange={update("name")} />
              <input className={inputClass} placeholder="Empresa" value={form.company} onChange={update("company")} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <input type="email" className={inputClass} placeholder="Email" value={form.email} onChange={update("email")} />
              <input className={inputClass} placeholder="Teléfono" value={form.phone} onChange={update("phone")} />
            </div>
            <textarea
              rows={5}
              className={`${inputClass} resize-y mb-4`}
              placeholder="¿Cómo podemos ayudarte?"
              value={form.message}
              onChange={update("message")}
            />
            <button
              onClick={handleSubmit}
              disabled={!form.name.trim()}
              className="w-full py-4 px-8 bg-[#25D366] text-white border-none rounded-xl text-base font-semibold cursor-pointer transition-all shadow-[0_4px_15px_rgba(37,211,102,0.25)] hover:bg-[#20C05C] hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(37,211,102,0.4)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2.5"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Enviar por WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
