import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { menuCategories } from "./menuData";
import CategoryNav from "./components/CategoryNav";
import MenuCategorySection from "./components/MenuCategorySection";

export const metadata: Metadata = {
  title: "Cardápio Digital | Prime House - Steakhouse & Pub",
  description:
    "Confira nosso cardápio completo: cortes nobres, porções, chopps artesanais, cervejas, vinhos e drinks. Prime House — Contagem, MG.",
};

export default function CardapioPage() {
  return (
    <div className="min-h-screen bg-background-dark">
      {/* Header */}
      <header className="relative bg-gradient-to-b from-black to-background-dark pt-8 pb-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <Link href="/">
            <Image
              src="/logo.webp"
              alt="Logo Prime House"
              width={80}
              height={80}
              priority
              className="w-20 h-20 mb-4"
            />
          </Link>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-primary mb-2">
            Cardápio Digital
          </h1>
          <p className="text-gray-400 text-sm sm:text-base max-w-md">
            Qualidade extrema é o nosso padrão. Escolha o que combina com você!
          </p>
        </div>
      </header>

      {/* Category Navigation */}
      <CategoryNav categories={menuCategories} />

      {/* Menu Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {menuCategories.map((category) => (
          <MenuCategorySection key={category.id} category={category} />
        ))}
      </main>

      {/* Footer CTA */}
      <footer className="bg-black border-t border-gray-800 py-8 px-4 text-center">
        <p className="text-gray-400 text-sm mb-4">
          Gostou? Faça sua reserva agora!
        </p>
        <a
          href="https://wa.me/5531983952556"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-black font-bold py-3 px-8 rounded-sm transition-all hover:scale-105 shadow-[0_0_15px_rgba(212,175,55,0.4)]"
        >
          <span className="material-symbols-outlined text-xl">
            chat
          </span>
          Reservar via WhatsApp
        </a>
        <div className="mt-6">
          <Link
            href="/"
            className="text-gray-500 hover:text-primary text-sm transition-colors"
          >
            ← Voltar para a página inicial
          </Link>
        </div>
      </footer>
    </div>
  );
}
