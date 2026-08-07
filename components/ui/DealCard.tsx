import Image from "next/image";

type DealSize = "big" | "wide" | "sm";

interface DealCardProps {
  id: string;
  img: string;
  title: string;
  short: string;
  price: string;
  items: string;
  note: string;
  size: DealSize;
}

const sizeClasses: Record<DealSize, string> = {
  big: "sm:col-span-2 sm:row-span-2", // hero tile
  wide: "sm:col-span-2",              // wide tile
  sm: "",                             // standard 1x1
};

export function DealCard({ id, img, title, short, price, items, note, size }: DealCardProps) {
  return (
    <article
      tabIndex={0}
      className={`group relative overflow-hidden rounded-lg cursor-pointer border border-flame/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-flame h-full w-full ${sizeClasses[size]}`}
    >
      {/* Image */}
      <Image
        src={`/broast_deals/${img}`}
        alt={title}
        fill
        sizes={size === "big" || size === "wide" ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 50vw, 25vw"}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* Permanent bottom scrim + title/price (fades out on hover) */}
      {/* Permanent bottom scrim removed as requested */}
      <div className="absolute inset-x-0 bottom-0 p-3.5 transition-all duration-300 group-hover:translate-y-2 group-hover:opacity-0">
        <h3 className="w-fit font-display text-[15px] leading-tight text-cream bg-ink/80 px-1.5 py-0.5 rounded sm:bg-transparent sm:px-0 sm:py-0">{short}</h3>
        <p className="w-fit mt-0.5 font-display text-sm text-flame bg-ink/80 px-1.5 py-0.5 rounded sm:bg-transparent sm:px-0 sm:py-0">{price}</p>
      </div>

      {/* Full detail reveal (slides up on hover / focus) */}
      <div className="absolute inset-0 flex flex-col justify-end gap-1.5 p-3.5 bg-ink/60 opacity-0 translate-y-2 transition-all duration-400 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
        <h3 className="font-display text-[15px] leading-tight text-flame">{title}</h3>
        <p className="font-body text-[12.5px] leading-snug text-cream/90">{items}</p>
        {note && (
          <p className="font-body text-[11px] italic text-grey">{note}</p>
        )}
        <span className="self-start mt-1 rounded-full bg-flame px-3 py-0.5 font-display text-sm text-ink">{price}</span>
      </div>
    </article>
  );
}
