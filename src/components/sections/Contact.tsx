import { useState } from "react"
import { Mail, Phone, Globe, MapPin, CircleCheck } from "lucide-react"

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const resetForm = () => {
    setSubmitted(false)
  }

  const handleSubmit = () => {
    setSubmitted(true)
  }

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
          {!submitted ? (
            <div className="bg-g50 rounded-[20px] p-10 border border-g200">
              <h3 className="text-xl font-bold text-g900 mb-6">Solicita tu cotización</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <input
                  className="w-full py-3.5 px-4 rounded-[10px] border-[1.5px] border-g200 text-[15px] outline-none transition-all bg-g50 focus:border-accent focus:bg-white focus:shadow-[0_0_0_3px_rgba(46,139,192,0.1)] font-[inherit]"
                  placeholder="Nombre completo"
                />
                <input
                  className="w-full py-3.5 px-4 rounded-[10px] border-[1.5px] border-g200 text-[15px] outline-none transition-all bg-g50 focus:border-accent focus:bg-white focus:shadow-[0_0_0_3px_rgba(46,139,192,0.1)] font-[inherit]"
                  placeholder="Empresa"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <input
                  type="email"
                  className="w-full py-3.5 px-4 rounded-[10px] border-[1.5px] border-g200 text-[15px] outline-none transition-all bg-g50 focus:border-accent focus:bg-white focus:shadow-[0_0_0_3px_rgba(46,139,192,0.1)] font-[inherit]"
                  placeholder="Email"
                />
                <input
                  className="w-full py-3.5 px-4 rounded-[10px] border-[1.5px] border-g200 text-[15px] outline-none transition-all bg-g50 focus:border-accent focus:bg-white focus:shadow-[0_0_0_3px_rgba(46,139,192,0.1)] font-[inherit]"
                  placeholder="Teléfono"
                />
              </div>
              <textarea
                rows={5}
                className="w-full py-3.5 px-4 rounded-[10px] border-[1.5px] border-g200 text-[15px] outline-none transition-all bg-g50 focus:border-accent focus:bg-white focus:shadow-[0_0_0_3px_rgba(46,139,192,0.1)] font-[inherit] resize-y mb-4"
                placeholder="¿Cómo podemos ayudarte?"
              />
              <button
                onClick={handleSubmit}
                className="w-full py-4 px-8 bg-gradient-to-br from-accent to-accent-light text-white border-none rounded-xl text-base font-semibold cursor-pointer transition-all shadow-[0_4px_15px_rgba(46,139,192,0.3)] hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(46,139,192,0.4)]"
              >
                Enviar solicitud →
              </button>
            </div>
          ) : (
            <div className="bg-g50 rounded-[20px] py-20 px-10 border border-g200 text-center">
              <div className="w-[72px] h-[72px] rounded-full bg-cyan/10 inline-flex items-center justify-center mb-5">
                <CircleCheck className="text-cyan" size={36} />
              </div>
              <h3 className="text-2xl font-bold text-g900 mb-3">¡Mensaje enviado!</h3>
              <p className="text-g500 text-[15px] mb-6">Nos pondremos en contacto contigo pronto.</p>
              <button
                onClick={resetForm}
                className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-[10px] text-sm font-semibold bg-gradient-to-br from-accent to-accent-light text-white shadow-[0_4px_20px_rgba(46,139,192,0.3)] hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(46,139,192,0.45)] transition-all"
              >
                Enviar otro mensaje
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
