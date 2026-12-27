"use client";
import { useEffect, useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";

const REELS = [
  "/assets/action%20videos/v1.mp4",
  "/assets/action%20videos/v4.mp4",
  "/assets/action%20videos/v5.mp4",
  "/assets/action%20videos/v6.mp4",
  "/assets/action%20videos/v7.mp4",
  "/assets/action%20videos/v8.mp4",
];

export function Reel() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Play video only when visible (and skip display:none desktop-hidden reels)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting && video.offsetParent !== null) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      const videos = containerRef.current.querySelectorAll("video");
      videos.forEach((video) => observer.observe(video));
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section className="min-h-[100svh] md:h-screen md:min-h-[580px] flex flex-col justify-center py-10 md:py-10 bg-cream text-ink relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[50vh] max-w-[720px] rounded-full bg-flame/12 blur-[110px] pointer-events-none"
      />
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center">
        <Reveal>
          <h2 className="font-script text-flame text-[clamp(2.6rem,6vw,4.2rem)] text-center mb-5 md:mb-6 rotate-[-2deg] drop-shadow-[0_1px_1px_rgba(10,10,11,0.35)]">
            See us in action
          </h2>
        </Reveal>
        
        <div className="relative w-full max-w-6xl flex items-center justify-center">
          {/* Supporting 3D Back Strip Artifact behind the reels */}
          <div
            aria-hidden="true"
            className="hidden md:flex items-center justify-center gap-2.5 absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 pointer-events-none px-2"
          >
            {/* Left 3D Diamond Ornament */}
            <svg
              viewBox="0 0 48 48"
              className="w-11 h-11 lg:w-14 lg:h-14 shrink-0 drop-shadow-[0_10px_20px_rgba(10,10,11,0.3)]"
            >
              <defs>
                <linearGradient id="reel-gem-tl" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFF4B8" />
                  <stop offset="100%" stopColor="#F5B301" />
                </linearGradient>
                <linearGradient id="reel-gem-br" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#B87A00" />
                  <stop offset="100%" stopColor="#4D3000" />
                </linearGradient>
              </defs>
              <polygon points="24,2 46,24 24,24" fill="#FFD24C" />
              <polygon points="24,2 24,24 2,24" fill="url(#reel-gem-tl)" />
              <polygon points="2,24 24,24 24,46" fill="url(#reel-gem-br)" />
              <polygon points="46,24 24,46 24,24" fill="#6E4600" />
              <polygon
                points="24,9 39,24 24,39 9,24"
                fill="#0A0A0B"
                stroke="#F5B301"
                strokeWidth="1.2"
              />
              <polygon points="24,18 30,24 24,30 18,24" fill="#F5B301" />
              <circle cx="21.5" cy="21" r="1.4" fill="#FFFFFF" opacity="0.85" />
            </svg>

            {/* Center 3D Pointed Obsidian & Gold Bar */}
            <svg
              viewBox="0 0 1000 84"
              preserveAspectRatio="none"
              className="flex-1 max-w-[980px] h-16 lg:h-[76px] drop-shadow-[0_14px_26px_rgba(10,10,11,0.28)]"
            >
              <defs>
                <linearGradient id="reel-bar-3d" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#26262C" />
                  <stop offset="18%" stopColor="#121215" />
                  <stop offset="72%" stopColor="#0A0A0B" />
                  <stop offset="100%" stopColor="#020203" />
                </linearGradient>
                <linearGradient id="reel-bar-rim" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFE680" />
                  <stop offset="50%" stopColor="#F5B301" />
                  <stop offset="100%" stopColor="#946200" />
                </linearGradient>
              </defs>
              {/* Main 3D pointed strip */}
              <polygon
                points="4,42 36,3 964,3 996,42 964,81 36,81"
                fill="url(#reel-bar-3d)"
                stroke="url(#reel-bar-rim)"
                strokeWidth="2.4"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              {/* Subtle top specular highlight */}
              <line
                x1="44"
                y1="9"
                x2="956"
                y2="9"
                stroke="#FFFFFF"
                strokeOpacity="0.16"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
              {/* Inner gold artifact hairline */}
              <polygon
                points="15,42 42,12 958,12 985,42 958,72 42,72"
                fill="none"
                stroke="#F5B301"
                strokeOpacity="0.4"
                strokeWidth="1"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Right 3D Diamond Ornament */}
            <svg
              viewBox="0 0 48 48"
              className="w-11 h-11 lg:w-14 lg:h-14 shrink-0 drop-shadow-[0_10px_20px_rgba(10,10,11,0.3)]"
            >
              <defs>
                <linearGradient id="reel-gem-tl-r" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFF4B8" />
                  <stop offset="100%" stopColor="#F5B301" />
                </linearGradient>
                <linearGradient id="reel-gem-br-r" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#B87A00" />
                  <stop offset="100%" stopColor="#4D3000" />
                </linearGradient>
              </defs>
              <polygon points="24,2 46,24 24,24" fill="#FFD24C" />
              <polygon points="24,2 24,24 2,24" fill="url(#reel-gem-tl-r)" />
              <polygon points="2,24 24,24 24,46" fill="url(#reel-gem-br-r)" />
              <polygon points="46,24 24,46 24,24" fill="#6E4600" />
              <polygon
                points="24,9 39,24 24,39 9,24"
                fill="#0A0A0B"
                stroke="#F5B301"
                strokeWidth="1.2"
              />
              <polygon points="24,18 30,24 24,30 18,24" fill="#F5B301" />
              <circle cx="21.5" cy="21" r="1.4" fill="#FFFFFF" opacity="0.85" />
            </svg>
          </div>

          <div
            ref={containerRef}
            className="relative z-10 w-full min-w-0 flex overflow-x-auto snap-x snap-mandatory gap-5 md:gap-12 px-4 md:px-0 pb-2 md:justify-center [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {REELS.map((src, index) => (
              <Reveal
                key={`${src}-${index}`}
                delay={100 * (index % 3)}
                className={`snap-center shrink-0 h-[58vh] max-h-[480px] min-h-[340px] aspect-[9/16] bg-ink rounded-3xl overflow-hidden border border-flame/35 relative group ${index >= 3 ? 'md:hidden' : ''}`}
              >
                <video
                  src={src}
                  muted
                  loop
                  playsInline
                  preload="none"
                  controlsList="nodownload noplaybackrate"
                  disablePictureInPicture
                  disableRemotePlayback
                  onContextMenu={(e) => e.preventDefault()}
                  suppressHydrationWarning
                  className="w-full h-full object-cover pointer-events-none select-none transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent pointer-events-none opacity-60" />
              </Reveal>
            ))}
          </div>
        </div>

        <p className="md:hidden mt-3 font-body text-[11px] uppercase tracking-[0.2em] text-ink/50 font-semibold">
          Swipe to watch →
        </p>
      </div>
    </section>
  );
}
