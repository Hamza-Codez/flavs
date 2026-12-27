import Image from "next/image";
import { Badge } from "./Badge";
import { buildWhatsAppUrl } from "@/lib/constants";
import {
  Flame,
  Star,
  Utensils,
  Pizza,
  Sandwich,
  Hamburger,
  Drumstick,
  Beef,
  Fish,
  Salad,
  CookingPot,
  Dessert,
} from "lucide-react";

interface DishCardProps {
  name: string;
  desc: string;
  price: number;
  image?: string;
  isVeg?: boolean;
  signature?: boolean;
  category?: string;
}

const ICON_CLASS = "relative z-10 w-5 h-5 sm:w-6 sm:h-6 text-flame drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)]";

function DishIcon({ name, category }: { name: string; category?: string }) {
  const lowerName = name.toLowerCase();
  const lowerCat = category?.toLowerCase() || "";

  if (lowerCat.includes("burger") || lowerName.includes("burger") || lowerName.includes("slider")) {
    return <Hamburger className={ICON_CLASS} strokeWidth={1.8} />;
  }
  if (lowerCat.includes("pizza") || lowerName.includes("pizza")) {
    return <Pizza className={ICON_CLASS} strokeWidth={1.8} />;
  }
  if (lowerCat.includes("shawarma") || lowerName.includes("shawarma") || lowerName.includes("wrap") || lowerName.includes("roll")) {
    return <Sandwich className={ICON_CLASS} strokeWidth={1.8} />;
  }
  if (lowerCat.includes("rice") || lowerName.includes("bowl") || lowerName.includes("rice") || lowerName.includes("biryani") || lowerName.includes("pulao")) {
    return <CookingPot className={ICON_CLASS} strokeWidth={1.8} />;
  }
  if (lowerCat.includes("bbq")) {
    return <Flame className={ICON_CLASS} strokeWidth={1.8} />;
  }
  if (lowerCat.includes("dessert") || lowerName.includes("dessert") || lowerName.includes("sweet") || lowerName.includes("cake") || lowerName.includes("ice cream") || lowerName.includes("shake")) {
    return <Dessert className={ICON_CLASS} strokeWidth={1.8} />;
  }
  if (lowerName.includes("chicken") || lowerName.includes("broast") || lowerName.includes("wings") || lowerName.includes("nuggets")) {
    return <Drumstick className={ICON_CLASS} strokeWidth={1.8} />;
  }
  if (lowerName.includes("beef") || lowerName.includes("steak") || lowerName.includes("mutton") || lowerName.includes("kabab") || lowerName.includes("tikka")) {
    return <Beef className={ICON_CLASS} strokeWidth={1.8} />;
  }
  if (lowerName.includes("fish") || lowerName.includes("prawn")) {
    return <Fish className={ICON_CLASS} strokeWidth={1.8} />;
  }
  if (lowerName.includes("salad") || lowerName.includes("veg") || lowerName.includes("fries")) {
    return <Salad className={ICON_CLASS} strokeWidth={1.8} />;
  }
  if (lowerName.includes("spicy")) {
    return <Flame className={ICON_CLASS} strokeWidth={1.8} />;
  }

  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return Math.abs(hash) % 2 === 0 ? (
    <Utensils className={ICON_CLASS} strokeWidth={1.8} />
  ) : (
    <Star className={ICON_CLASS} strokeWidth={1.8} />
  );
}

export function DishCard({ name, desc, price, image, isVeg, signature, category }: DishCardProps) {
  const orderUrl = buildWhatsAppUrl(
    `Hi Flavourz! I'd like to order ${name} (Rs. ${price.toLocaleString()}).`
  );

  return (
    <article className="group relative flex flex-row bg-gradient-to-b from-[#17171C] via-[#111115] to-[#0B0B0D] rounded-2xl overflow-hidden transition-all duration-300 ease-out border border-flame/20 border-b-[3px] border-b-black shadow-[0_10px_26px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.06)] hover:-translate-y-1 hover:border-flame/55 hover:shadow-[0_16px_34px_rgba(0,0,0,0.7),0_0_22px_rgba(245,179,1,0.12)] min-h-[144px]">
      {/* Left Visual Medallion — Real Dish Photo or Textured Peach 3D Popping Icon */}
      <div
        className={`relative w-[96px] sm:w-[122px] shrink-0 border-r border-flame/20 overflow-hidden flex items-center justify-center ${
          image
            ? "bg-ink"
            : "bg-gradient-to-b from-[#FBF4E7] via-[#F4E8D5] to-[#E8D8BE] shadow-[inset_0_4px_12px_rgba(45,25,5,0.18),inset_0_-1px_0_rgba(255,255,255,0.85)]"
        }`}
      >
        {image ? (
          <>
            <Image
              src={image}
              alt={name}
              fill
              sizes="122px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-ink/35 pointer-events-none" />
          </>
        ) : (
          <>
            {/* Fine tactile peach paper grain texture */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none opacity-[0.48]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(70,40,10,0.09) 0.75px, transparent 0.75px)",
                backgroundSize: "9px 9px",
              }}
            />

            {/* Popping 3D Beveled Obsidian & Gold Icon Medallion */}
            <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105">
              {/* 3D Rotated Obsidian Diamond Base */}
              <div
                aria-hidden="true"
                className="absolute inset-1 rotate-45 rounded-lg bg-gradient-to-b from-[#2E2E36] via-[#141418] to-[#060608] border border-flame/75 border-b-[2.5px] border-b-black shadow-[0_10px_18px_rgba(25,12,0,0.38),inset_0_1px_0_rgba(255,255,255,0.28)] overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-[0.18]"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(245,179,1,0.45) 0.6px, transparent 0.6px)",
                    backgroundSize: "6px 6px",
                  }}
                />
              </div>

              {/* Crisp 3D-Lit Gold Culinary Icon */}
              <DishIcon name={name} category={category} />
            </div>
          </>
        )}

        {signature && (
          <span
            title="Signature Dish"
            className="absolute top-2 left-2 z-20 px-1.5 py-0.5 rounded bg-ink/85 border border-flame/40 text-flame font-body text-[9px] font-bold uppercase tracking-wider backdrop-blur-sm"
          >
            ★ Pick
          </span>
        )}
      </div>

      {/* Right Editorial Menu Details */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col min-w-0 relative z-10">
        <div className="flex justify-between items-start gap-2 mb-1">
          <h3 className="font-display text-cream text-[clamp(0.98rem,1.4vw,1.12rem)] leading-snug group-hover:text-flame transition-colors truncate">
            {name}
          </h3>
          {isVeg && (
            <div className="shrink-0">
              <Badge type="veg" />
            </div>
          )}
        </div>

        <p className="font-body text-grey text-[0.78rem] sm:text-[0.83rem] leading-relaxed mb-3 flex-1 line-clamp-2">
          {desc}
        </p>

        <div className="flex items-center justify-between gap-2 mt-auto pt-2.5 border-t border-flame/15">
          <span className="font-body font-bold text-flame text-sm sm:text-base tracking-wide tabular-nums">
            Rs.&nbsp;{price.toLocaleString()}
          </span>

          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 rounded-full bg-ink border border-flame/35 hover:bg-flame hover:text-ink hover:border-flame text-flame font-body font-semibold text-[11px] uppercase tracking-wider transition-all duration-200"
          >
            Order
          </a>
        </div>
      </div>
    </article>
  );
}
