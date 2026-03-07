const WHATSAPP_URL = "https://wa.me/5531983952556";
const INSTAGRAM_URL = "https://www.instagram.com/primehousecontagem";

const QUICK_LINKS = [
  { href: "#home", label: "Início" },
  { href: "#about", label: "Sobre Nós" },
  { href: "#menu", label: "Nossos Cortes" },
  { href: WHATSAPP_URL, label: "Reservas", external: true },
] as const;

export default function Footer() {
  return (
    <footer id="contact" className="bg-black text-white pt-16 pb-8 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Branding */}
          <div className="flex flex-col items-center md:items-start">
            <div className="mb-6">
              <div className="flex flex-col items-center md:items-start">
                <span className="font-cinzel font-bold text-3xl text-primary tracking-widest leading-none">
                  PRIME
                </span>
                <span className="font-cinzel text-xs text-white tracking-[0.4em] leading-none mt-1">
                  HOUSE
                </span>
              </div>
            </div>
            <p className="text-gray-500 text-sm text-center md:text-left leading-relaxed">
              Excelência em carnes nobres e o melhor ambiente da cidade. Sua
              experiência gastronômica começa aqui.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center">
            <h4 className="text-primary font-bold tracking-wider mb-6">
              MENU RÁPIDO
            </h4>
            <ul className="space-y-3 text-center">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...("external" in link && link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-end">
            <h4 className="text-primary font-bold tracking-wider mb-6">
              CONTATO
            </h4>
            <ul className="space-y-3 text-center md:text-right">
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center md:justify-end gap-2 text-gray-400 hover:text-white group"
                >
                  <span className="group-hover:text-primary transition-colors">
                    @primehousecontagem
                  </span>
                  <i className="fab fa-instagram text-xl" />
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center md:justify-end gap-2 text-gray-400 hover:text-white group"
                >
                  <span className="group-hover:text-primary transition-colors">
                    (31) 98395-2556
                  </span>
                  <i className="fab fa-whatsapp text-xl" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>© 2026 Prime House. Todos os direitos reservados.</p>
          <div className="mt-4 md:mt-0 flex space-x-4">
            <a href="#" className="hover:text-gray-400">
              Privacidade
            </a>
            <a href="#" className="hover:text-gray-400">
              Termos
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
