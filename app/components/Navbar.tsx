import Image from "next/image";

const NAV_LINKS = [
  { href: "#home", label: "Início" },
  { href: "#about", label: "Sobre" },
  { href: "#menu", label: "Menu" },
  { href: "#contact", label: "Contato" },
] as const;

const WHATSAPP_URL = "https://wa.me/5531983952556";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-black/90 backdrop-blur-md border-b border-primary/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="/">
              <Image
                src="/logo.webp"
                alt="Logo Prime House"
                width={80}
                height={80}
                priority
                className="w-20 h-20"
              />
            </a>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-primary-hover text-black font-bold py-2 px-6 rounded-sm transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(212,175,55,0.4)] flex items-center gap-2"
            >
              <span className="material-icons text-sm">restaurant</span>
              Reservar
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
