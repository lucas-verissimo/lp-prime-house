const WHATSAPP_URL = "https://wa.me/5531983952556";
const INSTAGRAM_URL = "https://www.instagram.com/primehousecontagem";
const CTA_BG_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAbDjCcq9V1wSb-AQ4x_vrivPdzuOg6kUDuxYXz6Pusge-_al25fxPwP5zXHMOk8U1SBuhZoDFpER3jwjedfk_KVwDgCDvhAzBzc7Dg5XY6A9f3W474miUGLUTcbFpGToLVsGrJkKpshWF_UFqUVHh55_YMnQYBb6zuHDlzHbjBnY58k3YzrfbZdaqc1zel9dffxsUxMceVAExkq91sbfi6um2nZG6Ty_f_QniGyMaIqne3IIfVYtm7qITLmLKJaGFaHnb-qKzb58s";

export default function CtaSection() {
  return (
    <section
      className="relative py-24 bg-fixed bg-cover bg-center"
      style={{ backgroundImage: `url('${CTA_BG_IMAGE}')` }}
    >
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
          EXPERIMENTE O{" "}
          <span className="text-primary italic">MELHOR</span>
        </h2>

        <p className="text-xl text-gray-200 mb-8 font-light">
          Venha conhecer o Prime House e transforme sua noite.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-sm text-black bg-primary hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.5)]"
          >
            <span className="material-symbols-outlined mr-2">
              calendar_today
            </span>
            FAZER RESERVA
          </a>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-base font-bold rounded-sm text-white hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm"
          >
            <span className="material-symbols-outlined mr-2">
              photo_camera
            </span>
            VER INSTAGRAM
          </a>
        </div>
      </div>
    </section>
  );
}
