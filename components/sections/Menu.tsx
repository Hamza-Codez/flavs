"use client";
import { useState } from "react";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menu";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DishCard } from "@/components/ui/DishCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { MenuDownloader } from "@/components/ui/MenuDownloader";

export function Menu() {
  const [activeCategory, setActiveCategory] = useState("Signature");

  const filteredItems = MENU_ITEMS.filter((item) =>
    activeCategory === "Signature" ? item.signature : item.category === activeCategory
  );

  return (
    <section id="menu" className="py-24 bg-charcoal relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vh] bg-flame/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <Reveal>
          <SectionHeading
            eyebrow="Tempting Flavours"
            title="Signature Menu"
            scriptAccent="Fresh"
          />
        </Reveal>

        {/* Category Pills — horizontal scroll on all screen sizes */}
        <Reveal delay={100}>
          <div className="flex overflow-x-auto pb-3 mb-10 gap-2 snap-x snap-mandatory scrollbar-hide">
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`snap-center shrink-0 px-5 py-2 rounded-full font-body font-semibold text-sm transition-all duration-300 border min-h-[44px] ${
                  activeCategory === category
                    ? "bg-flame border-flame text-ink shadow-[0_0_16px_var(--color-flame-glow)]"
                    : "bg-ink border-line text-cream hover:border-flame/50 hover:text-flame"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Dish Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 min-h-[300px]">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <Reveal key={item.id} delay={60 + index * 40}>
                <DishCard {...item} />
              </Reveal>
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-20 gap-4">
              <p className="font-body text-grey text-base">No dishes listed in this category yet.</p>
              <button
                type="button"
                onClick={() => setActiveCategory("Signature")}
                className="font-body text-sm text-flame underline underline-offset-4 hover:text-flame-bright transition-colors"
              >
                View Signature dishes
              </button>
            </div>
          )}
        </div>

        {/* CTA */}
        <Reveal delay={200} className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
          <MenuDownloader />
        </Reveal>
      </div>
    </section>
  );
}
