interface ReviewProps {
  name: string;
  rating: number;
  text: string;
  localGuide?: boolean;
}

export function ReviewCard({ name, rating, text, localGuide }: ReviewProps) {
  return (
    <div className="bg-charcoal border border-line rounded-xl p-6 h-full flex flex-col hover:-translate-y-1 transition-transform duration-300">
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className={`w-5 h-5 ${i < rating ? "text-flame" : "text-line"}`} fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="font-body text-cream/90 text-[clamp(0.85rem,1.4vw,1rem)] leading-relaxed mb-6 flex-1 italic">
        &quot;{text}&quot;
      </p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-line flex items-center justify-center text-cream font-bold shrink-0">
          {name.charAt(0)}
        </div>
        <div>
          <h3 className="font-body font-semibold text-cream text-sm">{name}</h3>
          {localGuide && <span className="text-xs text-grey">Local Guide</span>}
        </div>
      </div>
    </div>
  );
}
