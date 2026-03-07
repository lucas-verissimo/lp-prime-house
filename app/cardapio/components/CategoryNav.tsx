"use client";

import { useEffect, useState, useCallback } from "react";
import type { MenuCategory } from "../menuData";

interface CategoryNavProps {
  categories: MenuCategory[];
}

export default function CategoryNav({ categories }: CategoryNavProps) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");

  const handleClick = useCallback((id: string) => {
    const el = document.getElementById(`category-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: "-30% 0px -60% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id.replace("category-", "");
          setActiveId(id);

          // Auto-scroll the nav button into view
          const btn = document.getElementById(`nav-${id}`);
          btn?.scrollIntoView({
            behavior: "smooth",
            inline: "center",
            block: "nearest",
          });
        }
      });
    }, observerOptions);

    categories.forEach((cat) => {
      const el = document.getElementById(`category-${cat.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [categories]);

  return (
    <nav className="sticky top-0 z-40 bg-background-dark/95 backdrop-blur-md border-b border-gray-800 py-3">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 -mb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`nav-${cat.id}`}
              onClick={() => handleClick(cat.id)}
              className={`
                flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium
                whitespace-nowrap transition-all duration-200 flex-shrink-0
                ${
                  activeId === cat.id
                    ? "bg-primary text-black shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                    : "bg-[#1a1a1a] text-gray-400 hover:text-white hover:bg-[#252525] border border-gray-800"
                }
              `}
            >
              <span className="material-symbols-outlined text-base">
                {cat.icon}
              </span>
              {cat.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
