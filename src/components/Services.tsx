import { motion } from "motion/react";
import { Calculator, Briefcase, FileText, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Asesoría Contable",
      description:
        "Claridad en los números y cumplimiento de normativas. Transformamos datos complejos en información estratégica para la toma de decisiones.",
      icon: Calculator,
      color: "text-blue-500",
      bg: "bg-blue-50",
    },
    {
      title: "Outsourcing",
      description:
        "Delegación total de la carga administrativa y nómina. Enfócate en el core de tu negocio mientras nosotros gestionamos tu operatividad con precisión.",
      icon: Briefcase,
      color: "text-secondary",
      bg: "bg-cyan-50",
    },
    {
      title: "Gestión Tributaria",
      description:
        "Planeación fiscal estratégica y cumplimiento ante entidades reguladoras. Aseguramos el cumplimiento de NIIF y normativa fiscal local, evitando sanciones.",
      icon: FileText,
      color: "text-accent",
      bg: "bg-yellow-50",
    },
  ];

  return (
    <section
      id="servicios"
      className="py-24 bg-background relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">
              Nuestras Soluciones
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
              Servicios integrales para el{" "}
              <span className="text-primary">éxito financiero</span>
            </h3>
            <p className="text-text-secondary text-lg leading-relaxed">
              Diseñamos estrategias a la medida de tu empresa, garantizando
              cumplimiento normativo estricto y optimización fiscal.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl p-8 shadow-lg shadow-gray-200/50 border border-gray-100 hover:shadow-xl hover:border-secondary/30 transition-all duration-300"
            >
              <div
                className={`w-14 h-14 rounded-xl ${service.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <service.icon className={`w-7 h-7 ${service.color}`} />
              </div>

              <h4 className="text-xl font-bold text-primary mb-4">
                {service.title}
              </h4>

              <p className="text-text-secondary leading-relaxed mb-8">
                {service.description}
              </p>

              <a
                href="#contacto"
                className="inline-flex items-center gap-2 text-primary font-semibold group-hover:text-secondary transition-colors mt-auto"
              >
                Saber más
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
