import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white/80 py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-primary font-bold text-xl shadow-lg group-hover:shadow-secondary/30 transition-shadow">
                FJ
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                Consultorías
              </span>
            </a>
            <p className="text-sm leading-relaxed max-w-xs">
              Tranquilidad financiera y cumplimiento tributario impecable para
              tu empresa. Expertos en Outsourcing y normativa contable.
            </p>
            <p className="text-sm font-medium text-white/60">
              NIT: 902.026.617 - 9
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors border border-white/10"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors border border-white/10"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors border border-white/10"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors border border-white/10"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
              Servicios
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="hover:text-secondary transition-colors text-sm flex items-center gap-2"
                >
                  <ArrowRight className="w-3 h-3" /> Asesoría Contable
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-secondary transition-colors text-sm flex items-center gap-2"
                >
                  <ArrowRight className="w-3 h-3" /> Outsourcing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-secondary transition-colors text-sm flex items-center gap-2"
                >
                  <ArrowRight className="w-3 h-3" /> Gestión Tributaria
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-secondary transition-colors text-sm flex items-center gap-2"
                >
                  <ArrowRight className="w-3 h-3" /> Auditoría
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
              Empresa
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#nosotros"
                  className="hover:text-secondary transition-colors text-sm flex items-center gap-2"
                >
                  <ArrowRight className="w-3 h-3" /> Nosotros
                </a>
              </li>
              <li>
                <a
                  href="#casos-de-exito"
                  className="hover:text-secondary transition-colors text-sm flex items-center gap-2"
                >
                  <ArrowRight className="w-3 h-3" /> Casos de Éxito
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  className="hover:text-secondary transition-colors text-sm flex items-center gap-2"
                >
                  <ArrowRight className="w-3 h-3" /> Contacto
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-secondary transition-colors text-sm flex items-center gap-2"
                >
                  <ArrowRight className="w-3 h-3" /> Blog Financiero
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
              Legal
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="hover:text-secondary transition-colors text-sm flex items-center gap-2"
                >
                  <ArrowRight className="w-3 h-3" /> Políticas de Privacidad
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-secondary transition-colors text-sm flex items-center gap-2"
                >
                  <ArrowRight className="w-3 h-3" /> Términos y Condiciones
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-secondary transition-colors text-sm flex items-center gap-2"
                >
                  <ArrowRight className="w-3 h-3" /> Aviso Legal
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>
            &copy; {new Date().getFullYear()} FJ Consultorías. Todos los
            derechos reservados.
          </p>
          <p>Diseñado para la excelencia financiera.</p>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/573005258502"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:-translate-y-1 transition-all duration-300"
        aria-label="Contactar por WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </footer>
  );
}
