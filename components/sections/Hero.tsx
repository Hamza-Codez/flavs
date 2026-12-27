"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { MotifStrip } from "@/components/ui/MotifStrip";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppUrl } from "@/lib/constants";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const HERO_VIDEOS = [
  { src: "/assets/videos/bg3.mp4", label: "Fresh from the Grill" },
  { src: "/assets/videos/bg4.mp4", label: "Sizzling Kitchen" },
  { src: "/assets/videos/bg5.mp4", label: "Signature Flavours" },
  { src: "/assets/videos/bg6.mp4", label: "Flavourz Lounge" },
] as const;

// Symmetrical 45deg diamond-square keeping the 4 pointed corners
const DIAMOND_SQUARE_CLIP = "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)";

interface DiamondVideoTileProps {
  activeSrc: string;
  label: string;
  isHeroVisible: boolean;
  className?: string;
  onClick?: () => void;
}

function DiamondVideoTile({
  activeSrc,
  label,
  isHeroVisible,
  className = "",
  onClick,
}: DiamondVideoTileProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const syncPlayback = () => {
      if (isHeroVisible && document.visibilityState === "visible") {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    return () => document.removeEventListener("visibilitychange", syncPlayback);
  }, [activeSrc, isHeroVisible]);

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      aria-label={`Swap ${label}`}
      className={`group relative aspect-square cursor-pointer focus:outline-none ${className}`}
    >
      {/* Crisp offset golden diamond-square outline */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute -inset-[5px] w-[calc(100%+10px)] h-[calc(100%+10px)] pointer-events-none overflow-visible transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      >
        <polygon
          points="50,1.5 98.5,50 50,98.5 1.5,50"
          fill="none"
          stroke="#F5B301"
          strokeWidth="2.4"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Clipped single video square (1 decoder per tile instead of 4) */}
      <div
        className="relative w-full h-full overflow-hidden bg-ink shadow-[0_14px_34px_rgba(10,10,11,0.2)]"
        style={{ clipPath: DIAMOND_SQUARE_CLIP }}
      >
        <video
          ref={videoRef}
          src={activeSrc}
          poster="/assets/lounge.webp"
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          disableRemotePlayback
          onContextMenu={(e) => e.preventDefault()}
          suppressHydrationWarning
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Subtle dark vignette for crisp edge contrast */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-ink/35 via-transparent to-ink/10 pointer-events-none" />
      </div>
    </div>
  );
}

export function Hero() {
  // All 4 hero videos displayed simultaneously across the 4 interlocking diamond-squares
  const [slots, setSlots] = useState<[number, number, number, number]>([2, 1, 0, 3]);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  // Pause hero video playback and swap timer when scrolled out of view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Rotate all 4 videos smoothly across the 4 squares while visible
  const advanceSwap = useCallback(() => {
    setSlots(([a, b, c, d]) => [b, c, d, a]);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isHeroVisible) return;
    const timer = setInterval(advanceSwap, 4500);
    return () => clearInterval(timer);
  }, [advanceSwap, prefersReducedMotion, isHeroVisible]);

  // Clicking any square swaps it with the next tile
  const handleTileClick = (index: number) => {
    setSlots((prev) => {
      const updated: [number, number, number, number] = [...prev];
      const target = (index + 1) % 4;
      const temp = updated[index];
      updated[index] = updated[target];
      updated[target] = temp;
      return updated;
    });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full bg-cream text-ink pt-20 md:pt-24 flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle warm radial glow behind the 4-square cluster */}
      <div
        aria-hidden="true"
        className="absolute right-[-6%] top-1/2 -translate-y-1/2 w-[45vw] h-[45vw] max-w-[560px] max-h-[560px] rounded-full bg-flame/12 blur-[100px] pointer-events-none"
      />

      {/* Compact Split Content — right squares match the height of the left text block */}
      <div className="container mx-auto px-5 md:px-8 max-w-7xl py-6 md:py-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center w-full">
          {/* Left Column — Editorial Welcome Copy */}
          <div className="lg:col-span-5 flex flex-col items-center text-center lg:items-start lg:text-left">
            <h1 className="font-script text-flame text-[clamp(3.1rem,5.4vw,4.75rem)] leading-[1.08] tracking-normal drop-shadow-[0_1px_1px_rgba(10,10,11,0.35)] animate-fade-in-up">
              Taste the Tradition
            </h1>

            <p
              className="font-display text-ink text-[clamp(1.45rem,2.2vw,1.95rem)] leading-[1.2] mt-3 animate-fade-in-up"
              style={{ animationDelay: "100ms" }}
            >
              Come in, the grill is hot.
            </p>

            <p
              className="font-body text-ink/75 text-[clamp(0.92rem,1.15vw,1rem)] leading-relaxed max-w-[42ch] mt-3 animate-fade-in-up"
              style={{ animationDelay: "180ms" }}
            >
              Pizzas, loaded shawarmas, juicy burgers, sizzling BBQ and authentic Desi delights, made to bring you back.
            </p>

            {/* CTAs — matching Navbar Button style */}
            <div
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3 animate-fade-in-up"
              style={{ animationDelay: "260ms" }}
            >
              <Button
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 text-sm font-semibold tracking-wide rounded-full shadow-sm"
              >
                Order Now
              </Button>
              <Button
                href="/menu"
                variant="outline"
                className="px-4 py-1.5 text-sm font-semibold tracking-wide rounded-full shadow-sm !border-ink/40 !text-ink hover:!border-flame hover:!text-ink hover:!bg-flame/15"
              >
                View Menu
              </Button>
            </div>
          </div>

          {/* Right Column — 4 Tightly Interlocking Diamond-Square Video Tiles (2 larger center squares) */}
          <div className="lg:col-span-7 flex items-center justify-center lg:justify-end px-1 sm:px-0">
            <div className="relative w-full max-w-[380px] sm:max-w-[520px] lg:max-w-[560px] aspect-[510/360]">
              {/* Tile 1: Bottom-Left (smaller flanking) */}
              <div className="absolute left-[2.9%] top-[42.5%] w-[32.5%] z-20">
                <DiamondVideoTile
                  activeSrc={HERO_VIDEOS[slots[0]].src}
                  label={HERO_VIDEOS[slots[0]].label}
                  isHeroVisible={isHeroVisible}
                  onClick={() => handleTileClick(0)}
                />
              </div>

              {/* Tile 2: Top-Mid-Left (larger featured) */}
              <div className="absolute left-[19.2%] top-[0.6%] w-[42.4%] z-30">
                <DiamondVideoTile
                  activeSrc={HERO_VIDEOS[slots[1]].src}
                  label={HERO_VIDEOS[slots[1]].label}
                  isHeroVisible={isHeroVisible}
                  onClick={() => handleTileClick(1)}
                />
              </div>

              {/* Tile 3: Bottom-Mid-Right (larger featured) */}
              <div className="absolute left-[38.4%] bottom-[0.6%] w-[42.4%] z-30">
                <DiamondVideoTile
                  activeSrc={HERO_VIDEOS[slots[2]].src}
                  label={HERO_VIDEOS[slots[2]].label}
                  isHeroVisible={isHeroVisible}
                  onClick={() => handleTileClick(2)}
                />
              </div>

              {/* Tile 4: Top-Right (smaller flanking) */}
              <div className="absolute left-[64.5%] top-[11.4%] w-[32.5%] z-20">
                <DiamondVideoTile
                  activeSrc={HERO_VIDEOS[slots[3]].src}
                  label={HERO_VIDEOS[slots[3]].label}
                  isHeroVisible={isHeroVisible}
                  onClick={() => handleTileClick(3)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Animated Repeating Diamond & Calligraphy Strip */}
      <div className="w-full relative z-10">
        <MotifStrip animate />
      </div>
    </section>
  );
}
