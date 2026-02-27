import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "María Fernanda López",
      role: "Directora General",
      company: "TechSolutions S.A.",
      image:
        "https://storage.googleapis.com/aistudio-user-content-us-west2/user-103742922355/1740687467652-32130310-8914-4876-9d8a-66683884e9d0.jpeg",
      quote:
        "Desde que confiamos en FJ Consultorías, nuestra rentabilidad ha mejorado significativamente. Su planeación fiscal nos ha evitado dolores de cabeza y sanciones.",
    },
    {
      name: "Carlos Ramírez",
      role: "Gerente Financiero",
      company: "Grupo Inmobiliario CR",
      image:
        "https://storage.googleapis.com/aistudio-user-content-us-west2/user-103742922355/1740687467652-5a213a85-f09b-4e89-913a-a1622351d454.jpeg",
      quote:
        "El outsourcing contable ha sido un alivio. Delegar la carga administrativa nos permite enfocarnos en expandir nuestro negocio con la tranquilidad de estar al día.",
    },
    {
      name: "Andrea Gómez",
      role: "Fundadora",
      company: "Innovate Marketing",
      image:
        "https://storage.googleapis.com/aistudio-user-content-us-west2/user-103742922355/1740687467652-52037905-f9d2-4916-8344-938b81d77a06.jpeg",
      quote:
        "Su equipo es altamente profesional y siempre están disponibles para resolver nuestras dudas. La implementación de NIIF fue impecable gracias a su asesoría.",
    },
  ];

  return (
    <section
      id="casos-de-exito"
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
            <h2 className="text-secondary font-bold tracking-wider uppercase text-sm mb-3">
              Casos de Éxito
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              Resultados que{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                hablan por sí solos
              </span>
            </h3>
            <p className="text-text-secondary text-lg leading-relaxed">
              Empresas que han transformado su gestión financiera y asegurado su
              cumplimiento normativo con nuestro respaldo.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg shadow-gray-200/50 border border-gray-100 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-secondary/20" />

              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-text-secondary italic mb-8 relative z-10 leading-relaxed">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary/10"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-primary text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-text-secondary">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
