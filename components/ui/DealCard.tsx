import Image from "next/image";

interface DealCardProps {
  code: string;
  photoUrl: string;
  title: string;
  short: string;
  items: string;
  price: string;
  isSelected?: boolean;
  onSelect?: () => void;
}

export function DealCard({
  code,
  photoUrl,
  title,
  short,
  items,
  price,
  isSelected = false,
  onSelect,
}: DealCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={`group relative w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-all duration-250 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-flame cursor-pointer ${
        isSelected
          ? "bg-gradient-to-b from-[#FFF9EE] via-[#F9EFE0] to-[#F2E3C9] border-2 border-flame shadow-[inset_0_3px_10px_rgba(140,85,10,0.22),inset_0_-1px_0_rgba(255,255,255,0.95),0_0_22px_rgba(245,179,1,0.28)]"
          : "bg-gradient-to-b from-[#FAF3E8] via-[#F4EAD9] to-[#ECE0CC] border border-[#D8C7AB] shadow-[inset_0_3px_9px_rgba(40,22,5,0.16),inset_0_-1px_0_rgba(255,255,255,0.85),0_2px_6px_rgba(0,0,0,0.35)] hover:border-flame/80 hover:from-[#FFF8EC] hover:to-[#F3E5CE]"
      }`}
    >
      {/* Fine tactile paper/stone grain texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(70,40,10,0.08) 0.7px, transparent 0.7px)",
          backgroundSize: "9px 9px",
        }}
      />

      {/* Recessed Real Food Thumbnail */}
      <div
        className={`relative z-10 w-14 h-12 sm:w-16 sm:h-12 rounded-lg overflow-hidden shrink-0 bg-ink border transition-all shadow-[inset_0_2px_6px_rgba(0,0,0,0.45),0_1px_0_rgba(255,255,255,0.7)] ${
          isSelected
            ? "border-flame ring-1 ring-flame/50"
            : "border-[#CBB696] group-hover:border-flame/70"
        }`}
      >
        <Image
          src={photoUrl}
          alt={title}
          fill
          sizes="64px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
      </div>

      {/* Deal Code, Title & Short Items */}
      <div className="relative z-10 flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="font-body text-[10px] font-extrabold tracking-wider text-[#A46D00]">
            {code}
          </span>
          <h3 className="font-display text-ink text-sm leading-tight truncate group-hover:text-black transition-colors">
            {short}
          </h3>
        </div>
        <p className="font-body text-[11px] text-ink/65 truncate mt-0.5">
          {items}
        </p>
      </div>

      {/* Popping 3D Black Price Tag */}
      <div className="relative z-10 shrink-0 text-right pl-1">
        <span className="inline-block font-body font-bold text-flame text-xs sm:text-sm tabular-nums whitespace-nowrap px-2.5 py-1 rounded-lg bg-gradient-to-b from-[#2B2B31] via-[#121215] to-[#060608] border border-flame/40 border-b-[2.5px] border-b-black shadow-[0_5px_10px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.22)]">
          {price}
        </span>
      </div>
    </button>
  );
}
