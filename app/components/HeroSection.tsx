const WHATSAPP_URL = "https://wa.me/5531983952556";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image + Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Premium grilled steak with embers"
          className="w-full h-full object-cover fixed top-0 left-0"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWysRlC1IPL9kAYYMNUBhkL8528MU8oO6HK6sVLMIOFJgTAEz8pZC1kAmZoclbL2B91addtv02NOXvh8yhbD5Jvpy5da6jYM862X2WmbsmoFBODBgMY-8UMyemy4bLhEt5PH7Zv18KunPD1rxYcvSKp_QH-3m2AXF0gHuhZEZiBbB6md9bG7g2Vv3dqdyZRDvJSMHtVjDJs06pshATvMwN5GvaXr-Pe6HfU-KGhMBfgIPp03EnDJesWPjzr9-lD4TwVD0GkN6UY8k"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background-dark/95 w-full h-full" />
        <div className="absolute inset-0 bg-black/40 w-full h-full" />
      </div>

      {/* Animated Glow Effects */}
      <div className="absolute top-0 w-full h-full z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse delay-700" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto pt-24">
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary mb-6 leading-tight drop-shadow-2xl">
          MAIS QUE UM PUB,
          <br />
          <span className="block mt-2">O SEU NOVO DESTINO.</span>
        </h1>

        <p className="text-white text-lg md:text-2xl font-light font-body mb-12 max-w-3xl mx-auto drop-shadow-lg tracking-wide">
          A régua do Happy Hour subiu. Carnes no ponto e chopp impecável. Você
          merece mais!
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-10 py-5 bg-gradient-to-r from-primary to-[#b38728] overflow-hidden rounded-sm text-black font-extrabold text-lg shadow-[0_0_25px_rgba(212,175,55,0.5)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(212,175,55,0.7)] border border-yellow-400/30"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              RESERVAR VIA WHATSAPP
              <span className="material-icons group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent z-10" />
    </section>
  );
}
