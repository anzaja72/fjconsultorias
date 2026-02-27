import { motion } from "motion/react";
import { Send, Phone, Mail, MapPin } from "lucide-react";

export default function ContactCTA() {
  return (
    <section
      id="contacto"
      className="py-24 bg-primary relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <h2 className="text-secondary font-bold tracking-wider uppercase text-sm mb-3">
              Contacto Directo
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Asegura el futuro{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-blue-400">
                financiero de tu empresa
              </span>
            </h3>
            <p className="text-white/80 text-lg leading-relaxed mb-10 max-w-lg">
              Déjanos tus datos y un experto analizará la situación fiscal de tu
              empresa hoy mismo. No dejes tu cumplimiento normativo al azar.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <Phone className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-white/60 uppercase tracking-wider font-semibold">
                    Llámanos
                  </p>
                  <p className="text-lg font-medium">+57 300 525 8502</p>
                  <p className="text-sm text-white/80">+57 323 313 7080</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <Mail className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-white/60 uppercase tracking-wider font-semibold">
                    Escríbenos
                  </p>
                  <p className="text-lg font-medium">
                    nfernandez@fjconsultorias.com
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <MapPin className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-white/60 uppercase tracking-wider font-semibold">
                    Visítanos
                  </p>
                  <p className="text-lg font-medium">
                    CR 44 No 90 - 122 ED Altea AP 801
                  </p>
                  <p className="text-sm text-white/80">
                    Barranquilla - Atlántico
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl shadow-black/20 relative"
          >
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/20 rounded-full blur-2xl -z-10" />

            <h4 className="text-2xl font-bold text-primary mb-8 text-center">
              Solicita tu Análisis Gratuito
            </h4>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-text-primary mb-2"
                  >
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors bg-gray-50"
                    placeholder="Juan"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-text-primary mb-2"
                  >
                    Apellido
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors bg-gray-50"
                    placeholder="Pérez"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Empresa
                </label>
                <input
                  type="text"
                  id="company"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors bg-gray-50"
                  placeholder="Tu Empresa S.A.S."
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Correo Corporativo
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors bg-gray-50"
                  placeholder="juan@tuempresa.com"
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Servicio de Interés
                </label>
                <select
                  id="service"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors bg-gray-50 text-text-secondary"
                >
                  <option value="">Selecciona un servicio...</option>
                  <option value="contable">Asesoría Contable</option>
                  <option value="outsourcing">Outsourcing</option>
                  <option value="tributaria">Gestión Tributaria</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-primary/40 flex items-center justify-center gap-2 group"
              >
                Agendar Asesoría
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-xs text-center text-text-secondary mt-4">
                Tus datos están seguros. No enviamos spam.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
