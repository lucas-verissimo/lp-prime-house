import type { MenuCategory } from "../menuData";
import ProductCard from "./ProductCard";

interface MenuCategoryProps {
  category: MenuCategory;
}

export default function MenuCategorySection({ category }: MenuCategoryProps) {
  return (
    <section id={`category-${category.id}`} className="scroll-mt-32">
      {/* Category Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-[#8a6e1f] rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-black text-xl font-bold">
            {category.icon}
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
          {category.name}
        </h2>
      </div>

      {/* Products Grid — mobile-first: 2 cols → 3 cols on md → 4 cols on lg */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {category.items.map((item, index) => (
          <ProductCard key={`${category.id}-${index}`} item={item} />
        ))}
      </div>
    </section>
  );
}
