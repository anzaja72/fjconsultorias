import { motion } from "motion/react";
import { Target, TrendingUp, Cpu, CheckCircle } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      title: "Experiencia Comprobada",
      description:
        "Años de trayectoria asegurando el cumplimiento normativo y el éxito financiero de nuestros clientes.",
      icon: Target,
    },
    {
      title: "Auditorías Exitosas",
      description:
        "Historial impecable en la superación de auditorías y requerimientos ante entidades reguladoras.",
      icon: CheckCircle,
    },
    {
      title: "Tecnología de Vanguardia",
      description:
        "Utilizamos herramientas modernas para procesos ágiles, reportes en tiempo real y máxima seguridad.",
      icon: Cpu,
    },
    {
      title: "Crecimiento Sostenible",
      description:
        "Estrategias fiscales y contables diseñadas para optimizar tus recursos e impulsar tu rentabilidad.",
      icon: TrendingUp,
    },
  ];

  return (
    <section id="nosotros" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 aspect-[4/5] lg:aspect-square">
              <img
                src="https://i.imgur.com/E00t932.jpeg"
                alt="Equipo de FJ Consultorías"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />

              {/* Stats Overlay */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/50">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-3xl font-bold text-primary mb-1">+10</p>
                    <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                      Años de Exp.
                    </p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-secondary mb-1">
                      100%
                    </p>
                    <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                      Cumplimiento
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl -z-10" />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-secondary font-bold tracking-wider uppercase text-sm mb-3">
              Por qué elegirnos
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6 leading-tight">
              Tu aliado estratégico en{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                gestión empresarial
              </span>
            </h3>
            <p className="text-text-secondary text-lg leading-relaxed mb-10">
              En FJ Consultorías no solo llevamos números, construimos
              confianza. Nuestro enfoque combina rigor técnico con innovación
              tecnológica para brindarte soluciones precisas y oportunas.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center border border-primary/10">
                      <feature.icon className="w-5 h-5 text-secondary" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
