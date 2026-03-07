const MENU_ITEMS = [
  {
    bgIcon: "restaurant",
    icon: "set_meal",
    title: "Cortes Nobres",
    description:
      "Ancho, Picanha, Contra Filé servidos no ponto perfeito que você desejar.",
  },
  {
    bgIcon: "local_bar",
    icon: "sports_bar",
    title: "Chopp Artesanal",
    description:
      "Uma seleção rigorosa de chopps sempre na temperatura ideal para refrescar.",
  },
  {
    bgIcon: "chair",
    icon: "weekend",
    title: "Ambiente Premium",
    description:
      "Design moderno e rústico pensado para o seu conforto e bem-estar.",
  },
  {
    bgIcon: "workspace_premium",
    icon: "hotel_class",
    title: "Excelência Total",
    description:
      "Qualidade extrema não é exceção, é o nosso padrão diário.",
  },
] as const;

export default function MenuSection() {
  return (
    <section id="menu" className="py-24 bg-surface-dark relative overflow-hidden">
      {/* Decorative Blurs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full filter blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-600/5 rounded-full filter blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">
            Nosso Padrão
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            CORTES NOBRES &amp;{" "}
            <span className="text-primary">QUALIDADE EXTREMA</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MENU_ITEMS.map((item) => (
            <div
              key={item.title}
              className="group relative bg-background-dark p-8 rounded-lg border border-gray-800 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Background Icon */}
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-icons text-6xl text-primary">
                  {item.bgIcon}
                </span>
              </div>

              {/* Icon Badge */}
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-[#8a6e1f] rounded-lg flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-black text-2xl font-bold">
                  {item.icon}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 font-display">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
