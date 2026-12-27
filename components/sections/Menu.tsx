"use client";

import { useState, useMemo } from "react";
import { Search, Phone, X } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menu";
import { DishCard } from "@/components/ui/DishCard";
import { Reveal } from "@/components/ui/Reveal";
import { MenuDownloader } from "@/components/ui/MenuDownloader";
import { SITE_CONTACT } from "@/lib/constants";

export function Menu() {
  const [activeCategory, setActiveCategory] = useState("Signature");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of MENU_CATEGORIES) {
      counts[cat] = MENU_ITEMS.filter((item) =>
        cat === "Signature" ? item.signature : item.category === cat
      ).length;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return MENU_ITEMS.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }
    return MENU_ITEMS.filter((item) =>
      activeCategory === "Signature" ? item.signature : item.category === activeCategory
    );
  }, [activeCategory, searchQuery]);

  return (
    <section id="menu" className="py-12 md:py-16 bg-ink text-cream relative overflow-hidden flex-1">
      {/* Warm architectural lobby downlight cones */}
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[70vw] h-[42vh] bg-[radial-gradient(ellipse_at_top,rgba(245,179,1,0.12),transparent_70%)] pointer-events-none"
      />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        {/* Luxury Lobby Header Plaque */}
        <Reveal className="flex flex-col items-center text-center mb-10">
          <p className="font-script text-flame text-[clamp(2rem,4vw,3rem)] leading-none mb-1 drop-shadow-[0_2px_10px_rgba(245,179,1,0.2)]">
            Tempting Flavours
          </p>
          <h1 className="font-display text-cream text-[clamp(2rem,4.5vw,3.3rem)] leading-tight tracking-tight">
            Signature Menu
          </h1>

          {/* Gold hairline divider with centered 3D diamond stud */}
          <div className="flex items-center justify-center gap-3 w-full max-w-xs mt-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-flame/60" />
            <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4 shrink-0">
              <polygon points="12,1 23,12 12,23 1,12" fill="#0A0A0B" stroke="#F5B301" strokeWidth="1.6" />
              <polygon points="12,7 17,12 12,17 7,12" fill="#F5B301" />
            </svg>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-flame/60" />
          </div>

          <p className="font-body text-grey text-sm mt-3 max-w-md">
            Crafted fresh to order — dine in our lounge, pick up at the counter, or enjoy free 45-minute delivery across Kamalia.
          </p>
        </Reveal>

        {/* Sticky Lobby Category & Search Rail */}
        <div className="sticky top-[66px] md:top-[78px] z-30 -mx-4 px-4 md:mx-0 md:px-5 py-3 mb-9 bg-ink/92 backdrop-blur-md border-y md:border border-flame/20 md:rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.65)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Category Pills */}
            <div className="flex overflow-x-auto gap-1.5 sm:gap-2 snap-x snap-mandatory scrollbar-hide pb-0.5">
              {MENU_CATEGORIES.map((category) => {
                const isActive = !searchQuery.trim() && activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory(category);
                    }}
                    className={`snap-center shrink-0 px-4 py-2 rounded-full font-body font-semibold text-xs sm:text-sm transition-all duration-200 border cursor-pointer inline-flex items-center gap-1.5 ${
                      isActive
                        ? "bg-flame border-flame text-ink shadow-[0_0_16px_rgba(245,179,1,0.3)]"
                        : "bg-[#121216] border-line text-cream/85 hover:border-flame/50 hover:text-flame"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                        isActive ? "bg-ink/15 text-ink" : "bg-ink text-grey"
                      }`}
                    >
                      {categoryCounts[category]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Compact Lobby Search Input */}
            <div className="relative w-full lg:w-64 shrink-0">
              <Search className="w-4 h-4 text-flame/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes..."
                aria-label="Search menu dishes"
                className="w-full pl-9 pr-8 py-2 rounded-full bg-[#121216] border border-line focus:border-flame/70 focus:outline-none text-cream placeholder:text-grey/70 font-body text-xs sm:text-sm transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-grey hover:text-flame p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Active Category Label */}
        <div className="flex items-center justify-between mb-5 px-1">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-flame shadow-[0_0_8px_#F5B301]" />
            <h2 className="font-display text-cream text-xl sm:text-2xl tracking-tight">
              {searchQuery.trim()
                ? `Search results for "${searchQuery.trim()}"`
                : activeCategory === "Signature"
                ? "Chef's Signature Selection"
                : activeCategory}
            </h2>
          </div>
          <span className="font-body text-xs uppercase tracking-[0.16em] text-grey">
            {filteredItems.length} {filteredItems.length === 1 ? "Dish" : "Dishes"}
          </span>
        </div>

        {/* Dish Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 min-h-[300px]">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <Reveal key={item.id} delay={40 + (index % 6) * 35}>
                <DishCard {...item} />
              </Reveal>
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-20 gap-4 rounded-2xl border border-flame/15 bg-[#101014]">
              <p className="font-body text-grey text-base">
                No dishes found matching &quot;{searchQuery}&quot;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("Signature");
                }}
                className="font-body text-sm text-flame underline underline-offset-4 hover:text-flame-bright transition-colors cursor-pointer"
              >
                View Signature dishes
              </button>
            </div>
          )}
        </div>

        {/* Bottom Lobby Concierge Bar */}
        <Reveal delay={150} className="mt-14">
          <div className="rounded-2xl bg-gradient-to-b from-[#17171C] to-[#0E0E11] border border-flame/25 px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-[0_14px_34px_rgba(0,0,0,0.6)]">
            <div className="text-center sm:text-left">
              <p className="font-body text-[11px] uppercase tracking-[0.22em] text-flame font-bold">
                Flavourz Concierge
              </p>
              <p className="font-display text-cream text-lg sm:text-xl mt-0.5">
                Prefer the full printed menu or direct phone order?
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`tel:${SITE_CONTACT.uanTel}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-flame/40 hover:border-flame text-cream hover:text-flame font-body font-semibold text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-flame" />
                <span>UAN: {SITE_CONTACT.uanDisplay}</span>
              </a>
              <MenuDownloader />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
