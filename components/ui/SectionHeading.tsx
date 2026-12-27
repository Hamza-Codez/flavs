export function SectionHeading({
  eyebrow,
  title,
  scriptAccent,
  tone = "dark",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  scriptAccent?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const isLight = tone === "light";

  return (
    <div className={`relative text-center mb-12 ${className}`}>
      {eyebrow && (
        <p
          className={`font-body text-sm uppercase tracking-[0.12em] mb-2 font-semibold ${
            isLight ? "text-black" : "text-flame"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-[clamp(1.75rem,4vw,3rem)] leading-[1.05] tracking-tight relative z-10 ${
          isLight ? "text-black" : "text-cream"
        }`}
      >
        {title}
      </h2>
      {scriptAccent && (
        <span
          aria-hidden="true"
          className="font-script text-flame absolute left-1/2 -translate-x-1/2 -top-12 text-[clamp(4rem,10vw,6rem)] opacity-20 -z-10 rotate-[-5deg] pointer-events-none select-none"
        >
          {scriptAccent}
        </span>
      )}
    </div>
  );
}
