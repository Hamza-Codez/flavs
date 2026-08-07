export function Badge({ type }: { type: "veg" | "popular" | "spicy" }) {
  if (type === "veg") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-wild-green bg-wild-green/10 px-2 py-0.5 rounded-full border border-wild-green/20">
        <span className="w-1.5 h-1.5 rounded-full bg-wild-green" /> Veg
      </span>
    );
  }
  if (type === "popular") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-wild-green-2 bg-wild-green-2/10 px-2 py-0.5 rounded-full border border-wild-green-2/20">
        ★ Popular
      </span>
    );
  }
  if (type === "spicy") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-flame bg-flame/10 px-2 py-0.5 rounded-full border border-flame/20">
        🌶️ Spicy
      </span>
    );
  }
  return null;
}
