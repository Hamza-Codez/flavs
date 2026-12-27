"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { DEALS } from "@/data/deals";
import { DealCard } from "@/components/ui/DealCard";
import { buildWhatsAppUrl } from "@/lib/constants";

export function Deals() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [orderMode, setOrderMode] = useState<"Pickup" | "Delivery">("Pickup");
  const showcaseRef = useRef<HTMLDivElement>(null);

  const handleSelectDeal = (index: number) => {
    setSelectedIndex(index);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      showcaseRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const activeDeal = DEALS[selectedIndex];
  const whatsappUrl = buildWhatsAppUrl(
    `Hi Flavourz! I'd like to order ${activeDeal.code} ${activeDeal.title} (${activeDeal.price}) for ${orderMode}.`
  );

  return (
    <section
      id="deals"
      className="min-h-screen flex items-center py-10 lg:py-12 bg-ink text-cream relative overflow-hidden"
    >
      {/* Restrained warm architectural lobby downlight */}
      <div
        aria-hidden="true"
        className="absolute -top-28 left-1/2 -translate-x-1/2 w-[68vw] h-[44vh] bg-[radial-gradient(ellipse_at_top,rgba(245,179,1,0.11),transparent_70%)] pointer-events-none"
      />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10 flex flex-col gap-6">
        {/* 1. Theme-Consistent Lobby Header */}
        <div className="flex flex-col items-center text-center">
          <p className="font-script text-flame text-[clamp(1.85rem,3.4vw,2.6rem)] leading-none mb-0.5 drop-shadow-[0_2px_10px_rgba(245,179,1,0.2)]">
            Injected Broast
          </p>
          <h2 className="font-display text-cream text-[clamp(1.75rem,3.5vw,2.5rem)] leading-tight tracking-tight">
            Deals &amp; Broast
          </h2>

          {/* Gold hairline divider with centered 3D diamond stud */}
          <div className="flex items-center justify-center gap-3 w-full max-w-[220px] mt-2.5">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-flame/60" />
            <svg viewBox="0 0 24 24" aria-hidden="true" className="w-3.5 h-3.5 shrink-0">
              <polygon points="12,1 23,12 12,23 1,12" fill="#0A0A0B" stroke="#F5B301" strokeWidth="1.6" />
              <polygon points="12,7 17,12 12,17 7,12" fill="#F5B301" />
            </svg>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-flame/60" />
          </div>
        </div>

        {/* 2. Luxury 2-Panel Lobby Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* LEFT (5 cols): Ebony-Bezel Pedestal cradling Inward-Textured Peachish-White Showcase Card */}
          <div
            ref={showcaseRef}
            className="lg:col-span-5 scroll-mt-24 flex flex-col rounded-2xl bg-[#0D0D11] border border-flame/35 p-2 shadow-[0_20px_44px_rgba(0,0,0,0.8),inset_0_2px_12px_rgba(0,0,0,0.9)]"
          >
            <div className="relative flex-1 flex flex-col rounded-xl bg-gradient-to-b from-[#FBF5EA] via-[#F5EBDC] to-[#ECE0CC] text-ink border border-[#D8C5A6] shadow-[inset_0_5px_16px_rgba(40,22,5,0.2),inset_0_-1px_0_rgba(255,255,255,0.9)] overflow-hidden">
              {/* Fine tactile paper grain overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none opacity-[0.42]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(70,40,10,0.08) 0.75px, transparent 0.75px)",
                  backgroundSize: "10px 10px",
                }}
              />

              {/* Inlaid Real Dish Photo Frame */}
              <div className="relative z-10 p-3 pb-0">
                <div className="relative w-full h-[195px] sm:h-[250px] rounded-xl overflow-hidden bg-ink border border-[#C9B390] shadow-[inset_0_3px_12px_rgba(0,0,0,0.55),0_1px_0_rgba(255,255,255,0.85)]">
                  <Image
                    key={activeDeal.id}
                    src={activeDeal.photoUrl}
                    alt={activeDeal.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/25 pointer-events-none" />

                  {/* Top Bar inside Inlaid Photo: Selection Code + Pickup/Delivery Toggle */}
                  <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-ink/85 backdrop-blur-sm border border-flame/50 text-flame font-body text-[11px] font-bold tracking-wider shadow">
                      Selection {activeDeal.code}
                    </span>

                    <div className="inline-flex rounded-full bg-ink/85 backdrop-blur-sm p-0.5 border border-flame/30 shadow">
                      {(["Pickup", "Delivery"] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setOrderMode(mode)}
                          className={`px-2.5 py-0.5 rounded-full font-body text-[11px] font-semibold transition-all cursor-pointer ${
                            orderMode === mode
                              ? "bg-flame text-ink"
                              : "text-cream/80 hover:text-cream"
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Lower Engraved Peachish-White Details */}
              <div className="relative z-10 p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-ink text-xl sm:text-2xl leading-tight">
                      {activeDeal.title}
                    </h3>
                    <span className="font-body font-bold text-flame text-sm sm:text-base tabular-nums shrink-0 px-3 py-1 rounded-lg bg-gradient-to-b from-[#2B2B31] via-[#121215] to-[#060608] border border-flame/45 border-b-[2.5px] border-b-black shadow-[0_6px_12px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.22)]">
                      {activeDeal.price}
                    </span>
                  </div>
                  <p className="font-body text-ink/80 text-xs sm:text-sm leading-relaxed mt-1.5">
                    {activeDeal.items}
                  </p>
                  {activeDeal.note && (
                    <p className="font-body text-ink/55 text-xs italic mt-1">
                      {activeDeal.note}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-dashed border-ink/20">
                  <span className="font-body text-[11px] text-ink/65 font-medium">
                    Freshly prepared · <strong className="text-ink">{orderMode}</strong>
                  </span>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-1.5 rounded-full bg-flame hover:bg-flame-bright text-ink font-body font-bold text-sm tracking-wide shadow-[0_4px_14px_rgba(245,179,1,0.35)] transition-all hover:scale-[1.03] active:scale-[0.98]"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT (7 cols): Recessed Ebony Tray holding 10 Inward-Textured Peachish-White Deal Slots */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl bg-[#0B0B0E] border border-flame/25 p-3 sm:p-4 shadow-[inset_0_6px_26px_rgba(0,0,0,0.95)]">
            <div className="flex items-center justify-between mb-2.5 px-1">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-flame shadow-[0_0_8px_#F5B301]" />
                <span className="font-body text-[11px] uppercase tracking-[0.2em] text-flame/90 font-semibold">
                  Signature Combos
                </span>
              </div>
              <span className="font-body text-[11px] text-grey">
                Select any combo to preview
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {DEALS.map((deal, index) => (
                <DealCard
                  key={deal.id}
                  code={deal.code}
                  photoUrl={deal.photoUrl}
                  title={deal.title}
                  short={deal.short}
                  items={deal.items}
                  price={deal.price}
                  isSelected={selectedIndex === index}
                  onSelect={() => handleSelectDeal(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
