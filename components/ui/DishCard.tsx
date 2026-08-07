import { useMemo } from "react";
import { Badge } from "./Badge";
import { Flame, Star, Utensils, Pizza, Sandwich, Hamburger, Drumstick, Soup, Beef, Fish, Salad, CookingPot, Dessert } from "lucide-react";

interface DishCardProps {
  name: string;
  desc: string;
  price: number;
  image?: string; // Ignored as per design requirements
  isVeg?: boolean;
  category?: string;
}

function getIconForDish(name: string, category?: string) {
  const lowerName = name.toLowerCase();
  const lowerCat = category?.toLowerCase() || "";
  
  // Strict category overrides first
  if (lowerCat.includes("burger") || lowerName.includes("burger") || lowerName.includes("slider")) return Hamburger;
  if (lowerCat.includes("pizza") || lowerName.includes("pizza")) return Pizza;
  if (lowerCat.includes("shawarma") || lowerName.includes("shawarma") || lowerName.includes("wrap") || lowerName.includes("roll")) return Sandwich; 
  if (lowerCat.includes("rice") || lowerName.includes("bowl") || lowerName.includes("rice") || lowerName.includes("biryani")) return CookingPot;
  if (lowerCat.includes("bbq")) return Flame;
  if (lowerCat.includes("dessert") || lowerName.includes("dessert") || lowerName.includes("sweet") || lowerName.includes("cake") || lowerName.includes("ice cream") || lowerName.includes("shake")) return Dessert;

  // Name-based fallbacks
  if (lowerName.includes("chicken") || lowerName.includes("broast") || lowerName.includes("wings") || lowerName.includes("nuggets")) return Drumstick;
  if (lowerName.includes("beef") || lowerName.includes("steak") || lowerName.includes("mutton") || lowerName.includes("kabab") || lowerName.includes("tikka")) return Beef;
  if (lowerName.includes("fish") || lowerName.includes("prawn")) return Fish;
  if (lowerName.includes("salad") || lowerName.includes("veg") || lowerName.includes("fries")) return Salad;
  if (lowerName.includes("spicy")) return Flame;
  
  // Fallbacks for everything else
  const fallbacks = [Utensils, Star];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return fallbacks[Math.abs(hash) % fallbacks.length];
}

export function DishCard({ name, desc, price, isVeg, category }: DishCardProps) {
  const IconComponent = useMemo(() => getIconForDish(name, category), [name, category]);

  return (
    <div className="group relative flex flex-row bg-charcoal-2 rounded-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-[4px] border border-line hover:border-flame/30 hover:shadow-[0_8px_32px_var(--color-flame-glow)] h-[140px] sm:h-[150px]">
      {/* Hover glow */}
      <div className="absolute inset-0 bg-flame-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-2xl -z-10 pointer-events-none" />

      {/* Vector/Squarish Block Area (Replacing Image) */}
      <div className="relative w-[100px] sm:w-[130px] shrink-0 bg-charcoal flex items-center justify-center border-r border-line/30 overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500 bg-[repeating-linear-gradient(45deg,var(--color-flame)_0,var(--color-flame)_1px,transparent_0,transparent_50%)] bg-[length:12px_12px]" />
        
        {/* Vector Icon */}
        <div className="relative z-10 p-3 sm:p-4 bg-ink/50 rounded-xl sm:rounded-2xl border border-line/20 group-hover:border-flame/40 group-hover:scale-110 transition-all duration-500 shadow-xl">
          <IconComponent className="w-6 h-6 sm:w-8 sm:h-8 text-flame" strokeWidth={1.5} />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col relative z-10">
        <div className="flex justify-between items-start gap-2 mb-1.5">
          <h3 className="font-display text-cream text-[clamp(1rem,1.5vw,1.15rem)] leading-tight group-hover:text-flame transition-colors">
            {name}
          </h3>
          {isVeg && <div className="shrink-0"><Badge type="veg" /></div>}
        </div>
        <p className="font-body text-grey text-[clamp(0.75rem,1vw,0.85rem)] leading-relaxed mb-4 flex-1 line-clamp-2 sm:line-clamp-3">
          {desc}
        </p>
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-line/60">
          <span className="font-body font-bold text-flame text-base sm:text-lg tracking-wide tabular-nums">
            Rs.&nbsp;{price.toLocaleString()}
          </span>
          {isVeg && (
            <span className="font-body text-[10px] text-grey uppercase tracking-wider hidden sm:inline-block">Vegetarian</span>
          )}
        </div>
      </div>
    </div>
  );
}
