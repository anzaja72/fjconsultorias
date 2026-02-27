import { motion } from "motion/react";
import { Linkedin, Mail } from "lucide-react";

export default function Team() {
  const team = [
    {
      name: "Nelsy Jimenez",
      role: "Socia Fundadora",
      image: "https://i.imgur.com/LRfBQDi.jpeg",
    },
    {
      name: "Claudia Jimenez",
      role: "Gerente",
      image: "https://i.imgur.com/3fSsYVx.jpeg",
    },
    {
      name: "Juan Camilo Mejia",
      role: "Contador Junior",
      image: "https://i.imgur.com/28BilMf.jpeg",
    },
    {
      name: "Rossimary Sanjuanelo",
      role: "Contadora Junior",
      image: "https://i.imgur.com/SshH3X6.jpeg",
    },
  ];

  return (
    <section id="equipo" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-secondary font-bold tracking-wider uppercase text-sm mb-3">
              Nuestro Equipo
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              Expertos comprometidos con tu{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                crecimiento
              </span>
            </h3>
            <p className="text-text-secondary text-lg leading-relaxed">
              Conoce a los profesionales detrás de FJ Consultorías. Un equipo
              multidisciplinario listo para llevar la gestión financiera de tu
              empresa al siguiente nivel.
            </p>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative rounded-2xl overflow-hidden mb-6 aspect-[3/4] shadow-lg shadow-gray-200/50">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-4">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-secondary hover:text-primary transition-colors border border-white/30"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-secondary hover:text-primary transition-colors border border-white/30"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-xl font-bold text-primary mb-1">
                  {member.name}
                </h4>
                <p className="text-sm font-medium text-secondary">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
