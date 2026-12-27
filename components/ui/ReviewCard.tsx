interface ReviewProps {
  name: string;
  rating: number;
  text: string;
  localGuide?: boolean;
  avatarIndex?: number;
}

// Distinct Google-themed 3D avatar bubble palettes
const GOOGLE_AVATAR_THEMES = [
  "bg-gradient-to-br from-[#5C9CFF] to-[#1A73E8] text-white shadow-[0_4px_10px_rgba(26,115,232,0.4)]", // Google Blue
  "bg-gradient-to-br from-[#FF6E61] to-[#D93025] text-white shadow-[0_4px_10px_rgba(217,48,37,0.4)]", // Google Red
  "bg-gradient-to-br from-[#57C978] to-[#1E8E3E] text-white shadow-[0_4px_10px_rgba(30,142,62,0.4)]", // Google Green
  "bg-gradient-to-br from-[#FFD44D] to-[#F29900] text-ink shadow-[0_4px_10px_rgba(242,153,0,0.4)]",   // Google Yellow
  "bg-gradient-to-br from-[#A56EFF] to-[#7627BB] text-white shadow-[0_4px_10px_rgba(118,39,187,0.4)]", // Google Purple
  "bg-gradient-to-br from-[#34C6B8] to-[#00897B] text-white shadow-[0_4px_10px_rgba(0,137,123,0.4)]", // Google Teal
];

export function ReviewCard({ name, rating, text, localGuide, avatarIndex = 0 }: ReviewProps) {
  const avatarTheme = GOOGLE_AVATAR_THEMES[avatarIndex % GOOGLE_AVATAR_THEMES.length];

  return (
    <div className="relative bg-gradient-to-b from-white via-[#FDFDFC] to-[#F3F2EE] border border-white border-b-[3px] border-b-[#D4D1C8] rounded-2xl p-4 lg:p-5 h-full flex flex-col shadow-[0_14px_30px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,1)] hover:-translate-y-1.5 hover:shadow-[0_22px_40px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,1)] transition-all duration-300 overflow-hidden">
      {/* Subtle 3D fine-dot paper texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(10,10,11,0.06) 0.75px, transparent 0.75px)",
          backgroundSize: "10px 10px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)] ${
                i < rating ? "text-[#FBBC05]" : "text-black/15"
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        {/* Mini Google G mark */}
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
      </div>

      <p className="relative z-10 font-body text-ink/85 text-[0.84rem] lg:text-[0.88rem] leading-relaxed mb-4 flex-1 italic line-clamp-4">
        &quot;{text}&quot;
      </p>

      <div className="relative z-10 flex items-center gap-3 pt-2.5 border-t border-black/8">
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center font-body font-bold text-sm shrink-0 ring-2 ring-white ${avatarTheme}`}
        >
          {name.charAt(0)}
        </div>
        <div className="min-w-0">
          <h3 className="font-body font-bold text-ink text-sm leading-tight truncate">{name}</h3>
          {localGuide && (
            <span className="text-[11px] font-medium text-ink/55 block">Local Guide</span>
          )}
        </div>
      </div>
    </div>
  );
}
