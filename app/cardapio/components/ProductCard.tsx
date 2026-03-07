import Image from "next/image";
import type { MenuItem } from "../menuData";

interface ProductCardProps {
  item: MenuItem;
}

export default function ProductCard({ item }: ProductCardProps) {
  const isExternal = item.image.startsWith("http");

  return (
    <div className="group bg-[#151515] rounded-xl border border-gray-800 hover:border-primary/40 overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]">
      {/* Product Image */}
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        {isExternal ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-white font-semibold text-sm sm:text-base leading-tight mb-1">
          {item.name}
        </h3>

        {item.description && (
          <p className="text-gray-500 text-xs sm:text-sm mb-2">
            {item.description}
          </p>
        )}

        <div className="flex flex-col">
          <span className="text-primary font-bold text-base sm:text-lg">
            {item.price}
          </span>
          {item.priceSecondary && (
            <span className="text-text-gold/70 text-xs sm:text-sm">
              {item.priceSecondary}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
