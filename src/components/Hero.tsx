import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 lg:pt-32 overflow-hidden bg-primary">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[30%] -right-[10%] w-[70%] h-[70%] rounded-full bg-secondary/20 blur-[120px]" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-accent/10 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-8">
              <ShieldCheck className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-white/90 tracking-wide uppercase">
                Firma Contable Especializada
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
              Tranquilidad financiera y{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-blue-400">
                cumplimiento tributario
              </span>{" "}
              impecable para tu empresa
            </h1>

            <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              Somos expertos en Outsourcing y normativa contable. Optimizamos
              tus recursos, mitigamos riesgos y aseguramos el crecimiento
              sostenible de tu negocio con precisión absoluta.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#contacto"
                className="w-full sm:w-auto px-8 py-4 bg-secondary hover:bg-secondary/90 text-primary font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-secondary/20 hover:shadow-secondary/40 flex items-center justify-center gap-2 group"
              >
                Consulta Gratuita
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#servicios"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2"
              >
                Conoce nuestros servicios
              </a>
            </div>

            <div className="mt-12 flex items-center justify-center lg:justify-start gap-6 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                <span>Cumplimiento NIIF</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                <span>Auditorías Exitosas</span>
              </div>
            </div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-auto w-full max-w-lg mx-auto lg:max-w-none"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/50 aspect-[4/5] sm:aspect-square lg:aspect-[4/5] border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent z-10" />
              <img
                src="https://storage.googleapis.com/aistudio-user-content-us-west2/user-103742922355/1740687467652-9571b002-3647-4933-9097-909015091a1d.jpeg"
                alt="Consultor financiero profesional en su escritorio"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />

              {/* Floating Stats Card */}
              <div className="absolute bottom-6 left-6 right-6 z-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-xs uppercase tracking-wider font-semibold mb-1">
                    Precisión Fiscal
                  </p>
                  <p className="text-white font-bold text-xl">
                    100% Garantizada
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center border border-secondary/30">
                  <ShieldCheck className="w-6 h-6 text-secondary" />
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-secondary/20 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
