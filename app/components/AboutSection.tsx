const FEATURES = [
  {
    icon: "restaurant_menu",
    title: "Cortes Selecionados",
    description: "Ancho, Picanha, Contra Filé e porções impecáveis.",
  },
  {
    icon: "sports_bar",
    title: "Chopp Trincando",
    description: "A temperatura perfeita para acompanhar seu prato.",
  },
  {
    icon: "diamond",
    title: "Ambiente Sofisticado",
    description: "Decoração rústica moderna e acolhedora.",
  },
] as const;

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <div className="relative pl-6 border-l-4 border-primary mb-8">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-2">
                Esqueça a <span className="text-primary italic">pressa.</span>
              </h2>
              <p className="text-gray-400 text-lg">
                Viva uma experiência única de sabor.
              </p>
            </div>

            <p className="text-gray-300 mb-8 leading-relaxed text-lg">
              Você é nosso convidado especial para viver uma experiência única de
              sabor, qualidade e excelência! Reúna os amigos, traga a família e
              venha celebrar com a gente.
            </p>

            <ul className="space-y-6">
              {FEATURES.map((feature) => (
                <li key={feature.title} className="flex items-start">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                    <span className="material-symbols-outlined text-primary">
                      {feature.icon}
                    </span>
                  </span>
                  <div>
                    <h4 className="text-lg font-bold text-white">
                      {feature.title}
                    </h4>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-primary to-orange-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
            <div className="relative rounded-lg overflow-hidden shadow-2xl border border-gray-800">
              <img
                alt="Cozy Pub Interior"
                className="w-full h-auto object-cover transform transition-transform duration-700 hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8JsulmUIm7cZcwD_jcBYVOs0GX-zaI1pIXbVf1ysrSjrKlTS7kBTVXOdr57FuTMaH9HFzsxMQvC30RpXSo5GarixJ0evnQToqpjIav4s1rhsBb6pqqq-ZQHtqg8xF2Q0SYQGn5fVJLESYfpuo12HMbb5vy5Ut_Pkk5l7nyKTEZjrFDtkcirjQLibmja6ZhtLgLU6r6cV39ZTRtGRid2A_Wa48SEHXc4U6NZPUNxPt-2sETtAkUGfbmQHbeWg5j7aoR-R-gPiPGAo"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                <p className="text-primary font-display text-xl italic">
                  &quot;Qualidade extrema é o nosso padrão&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
