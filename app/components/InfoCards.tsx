const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/Mr1RB8fSsS5trqTb7";

const INFO_ITEMS = [
  {
    icon: "calendar_month",
    title: "Funcionamento",
    description: "Terça a Domingo",
  },
  {
    icon: "schedule",
    title: "Horário",
    description: "A partir das 18 horas",
  },
] as const;

export default function InfoCards() {
  return (
    <section className="py-16 bg-[#121212] border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
          {/* Top Accent Line */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-800">
            {/* Info Items */}
            {INFO_ITEMS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center justify-center p-4"
              >
                <span className="material-symbols-outlined text-4xl text-primary mb-4">
                  {item.icon}
                </span>
                <h3 className="text-white font-bold text-lg mb-1">
                  {item.title}
                </h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}

            {/* Location (with link) */}
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              <div className="flex flex-col items-center justify-center p-4">
                <span className="material-symbols-outlined text-4xl text-primary mb-4">
                  location_on
                </span>
                <h3 className="text-white font-bold text-lg mb-1">
                  Localização
                </h3>
                <p className="text-gray-400">
                  Av. Cruzeiro do Sul, 825
                  <br />
                  Jardim Riacho
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
