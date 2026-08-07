"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { DEALS } from "@/data/deals";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DealCard } from "@/components/ui/DealCard";
import { Reveal } from "@/components/ui/Reveal";
import { MenuDownloader } from "@/components/ui/MenuDownloader";

export function Deals() {
  const [displayDeals, setDisplayDeals] = useState(DEALS);

  useEffect(() => {
    // Keep the layout sizes exact
    const sizes = DEALS.map(d => d.size);
    
    // Create a copy to swap
    const newDeals = [...DEALS];
    
    // Pick a random index for the hero deal
    const randomIndex = Math.floor(Math.random() * newDeals.length);
    
    // Swap 0 and randomIndex
    const temp = newDeals[0];
    newDeals[0] = newDeals[randomIndex];
    newDeals[randomIndex] = temp;
    
    // Re-apply original sizes to preserve bento grid layout
    const finalDeals = newDeals.map((deal, index) => ({
      ...deal,
      size: sizes[index]
    }));
    
    setDisplayDeals(finalDeals);
  }, []);

  return (
    <section id="deals" className="py-24 bg-ink relative overflow-hidden">
      {/* Background texture using a food image at very low opacity */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/assets/zinger%20burger.webp"
          alt=""
          fill
          className="object-cover opacity-[0.04] blur-sm"
          sizes="100vw"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-ink/90" />
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="text-center mb-10">
          <p className="text-xs tracking-[0.3em] uppercase text-flame/80 mb-1">
            Injected Broast
          </p>
          <Reveal>
            <SectionHeading
              eyebrow="Best Value Combos"
              title="Deals & Broast"
              scriptAccent="Save"
            />
          </Reveal>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[150px] sm:auto-rows-[170px] gap-3 sm:gap-4 mb-16">
          {displayDeals.map((deal, index) => (
            <Reveal key={deal.id} delay={80 + index * 50} className={
              deal.size === 'big' ? 'sm:col-span-2 sm:row-span-2' : 
              deal.size === 'wide' ? 'sm:col-span-2' : 
              ''
            }>
              <DealCard {...deal} size={deal.size as "big" | "wide" | "sm"} />
            </Reveal>
          ))}
        </div>

        {/* Menu Downloader */}
        <Reveal delay={150} className="text-center mb-16">
          <MenuDownloader />
        </Reveal>

        {/* Delivery strip */}
        <Reveal delay={200}>
          <div className="w-full bg-flame rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6 text-center shadow-[0_4px_40px_var(--color-flame-glow)]">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-ink shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
              </svg>
              <span className="font-body font-bold text-ink text-base sm:text-lg">
                Free Home Delivery in 45 Minutes
              </span>
            </div>
            <span className="hidden md:block text-ink/30">·</span>
            <span className="font-body font-semibold text-ink/80 text-sm">Min Order Rs. 800</span>
            <span className="hidden md:block text-ink/30">·</span>
            <span className="font-body font-semibold text-ink/80 text-sm">Open 11am–12 Midnight</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
