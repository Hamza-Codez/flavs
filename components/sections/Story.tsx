"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, Flame, Clock, Leaf, Coffee } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type BadgeProps = {
  text: string;
  icon: string;
  position: string;
  delay: string;
  accentClip?: string;
  accentColor?: string;
};

type StripProps = {
  images: { src: string; alt: string; insetDark?: boolean }[];
  badges?: BadgeProps[];
  eyebrow: string;
  headline: string;
  body: string;
  side: "left" | "right";
  tone: "dark" | "light";
  priority?: boolean;
};

const getIcon = (name: string) => {
  switch (name) {
    case "MapPin": return MapPin;
    case "Star": return Star;
    case "Flame": return Flame;
    case "Clock": return Clock;
    case "Leaf": return Leaf;
    case "Coffee": return Coffee;
    default: return Star;
  }
};

function RevealStrip({
  images,
  badges,
  eyebrow,
  headline,
  body,
  side,
  tone,
  priority,
  prefersReducedMotion,
}: StripProps & { prefersReducedMotion: boolean }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (ref.current) observer.unobserve(ref.current);
        }
      },
      { threshold: 0.25, rootMargin: "0px 0px -10% 0px" }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const isDark = tone === "dark";

  return (
    <div
      ref={ref}
      className={`relative w-full min-h-[85svh] md:min-h-screen flex items-center py-14 md:py-16 overflow-hidden ${isDark ? "bg-ink text-cream" : "bg-cream text-ink"
        }`}
    >
      <div
        className={`container mx-auto px-4 md:px-8 max-w-7xl flex flex-col ${side === "left" ? "md:flex-row" : "md:flex-row-reverse"
          } gap-16 md:gap-20 items-center`}
      >
        {/* Images Side (Collage of 2 images with Badges) */}
        <div className="w-full md:w-1/2 flex flex-col gap-6 md:block relative z-10">

          <div className="relative aspect-square md:aspect-[1.1/1] w-full flex items-center justify-center -mb-20 md:mb-0">
            <div
              className={`absolute top-0 ${side === "left" ? "left-0 md:left-4" : "right-0 md:right-4"} w-[55%] aspect-[4/5] md:aspect-[3/4] rounded-lg overflow-hidden border border-white/30 transition-all duration-[900ms] ease-out z-10 ${isDark ? "shadow-[0_10px_40px_rgba(255,255,255,0.05)]" : "shadow-2xl"
                } ${isVisible || prefersReducedMotion
                  ? "opacity-100 scale-100 translate-y-0"
                  : "opacity-0 scale-[1.04] translate-y-8"
                }`}
            >
              {images[0].insetDark ? (
                <div className="absolute inset-0 bg-ink p-3 md:p-6 rounded-lg overflow-hidden shadow-inner">
                  <div className="relative w-full h-full rounded-md overflow-hidden">
                    <Image
                      src={images[0].src}
                      alt={images[0].alt}
                      fill
                      sizes="(max-width: 768px) 55vw, 30vw"
                      className="object-cover"
                      priority={priority}
                    />
                    {isDark && (
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent pointer-events-none" />
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <Image
                    src={images[0].src}
                    alt={images[0].alt}
                    fill
                    sizes="(max-width: 768px) 55vw, 30vw"
                    className="object-cover"
                    priority={priority}
                  />
                  {isDark && (
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent pointer-events-none" />
                  )}
                </>
              )}
            </div>

            <div
              className={`absolute top-[15%] md:top-[20%] ${side === "left" ? "right-0" : "left-0"} w-[60%] aspect-square rounded-2xl md:rounded-[2rem] overflow-hidden border border-white/30 transition-all duration-[1000ms] ease-out z-20 ${isDark ? "shadow-[0_10px_40px_rgba(255,255,255,0.05)]" : "shadow-2xl"
                } ${isVisible || prefersReducedMotion
                  ? "opacity-100 scale-100 translate-y-0 delay-[100ms]"
                  : "opacity-0 scale-[1.05] translate-y-12"
                }`}
            >
              {images[1].insetDark ? (
                <div className="absolute inset-0 bg-ink p-3 md:p-4 rounded-[0.2rem] overflow-hidden shadow-inner">
                  <div className="relative w-full h-full rounded-[0.2rem] overflow-hidden">
                    <Image
                      src={images[1].src}
                      alt={images[1].alt}
                      fill
                      sizes="(max-width: 768px) 60vw, 30vw"
                      className="object-cover"
                      priority={priority}
                    />
                    {isDark && (
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent pointer-events-none" />
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <Image
                    src={images[1].src}
                    alt={images[1].alt}
                    fill
                    sizes="(max-width: 768px) 60vw, 30vw"
                    className="object-cover"
                    priority={priority}
                  />
                  {isDark && (
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent pointer-events-none" />
                  )}
                </>
              )}
            </div>

            {/* Floating Badges */}
            {badges && badges.map((badge, idx) => {
              const IconComponent = getIcon(badge.icon);

              return (
                <div
                  key={idx}
                  className={`absolute ${badge.position} px-4 py-2 rounded-none -skew-x-12 shadow-lg z-30 transition-all duration-[800ms] ease-out border ${badge.accentClip ? "border-transparent" : (isDark ? "border-ink/20" : "border-ink")
                    } ${isDark ? "bg-cream text-ink" : "bg-ink text-cream"
                    } ${isVisible || prefersReducedMotion
                      ? `opacity-100 scale-100 translate-y-0 ${badge.delay}`
                      : "opacity-0 scale-[0.9] translate-y-8"
                    }`}
                >
                  {badge.accentClip && (
                    <div
                      className={`absolute inset-0 rounded-none border-[3px] md:border-4 ${badge.accentColor} pointer-events-none`}
                      style={{ clipPath: badge.accentClip }}
                    />
                  )}
                  <div className="flex items-center gap-2 skew-x-12 w-full h-full relative z-10">
                    <div className="p-1 rounded-none bg-flame/10">
                      <IconComponent className="w-3.5 h-3.5 text-flame" strokeWidth={2.5} />
                    </div>
                    <span className="font-body text-[8.5px] md:text-xs uppercase tracking-wide font-medium whitespace-nowrap pt-px">
                      {badge.text}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Text Side */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center text-center mt-6 md:mt-0 pb-14 relative z-20">
          <div className="max-w-[45ch] flex flex-col items-center">
            <p
              className={`font-body text-flame text-xs uppercase tracking-[0.2em] font-bold mb-5 transition-all duration-[800ms] ease-out ${isVisible || prefersReducedMotion ? "opacity-100 translate-y-0 delay-[200ms]" : "opacity-0 translate-y-8"
                }`}
            >
              {eyebrow}
            </p>
            <h3
              className={`font-display text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.1] tracking-tight mb-6 transition-all duration-[800ms] ease-out ${isVisible || prefersReducedMotion ? "opacity-100 translate-y-0 delay-[280ms]" : "opacity-0 translate-y-8"
                }`}
            >
              {headline}
            </h3>
            <p
              className={`font-body text-[clamp(1rem,1.2vw,1.1rem)] leading-[1.8] transition-all duration-[800ms] ease-out ${isDark ? "text-cream/80" : "text-ink/80"} ${isVisible || prefersReducedMotion ? "opacity-100 translate-y-0 delay-[360ms]" : "opacity-0 translate-y-8"
                }`}
            >
              {body}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Story() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const strips: StripProps[] = [
    {
      images: [
        { src: "/ambiance/ambi (2).webp", alt: "Green-lit FLAVOURZ CAFE storefront at night" },
        { src: "/ambiance/ambi (1).webp", alt: "Woven pendant lamps, green velvet chairs, brick warmth" }
      ],
      badges: [
        { text: "Heritage & Traditions", icon: "MapPin", position: "top-[4%] md:top-[15%] right-0 md:-right-6", delay: "delay-[400ms]", accentClip: "polygon(20% -10%, 110% -10%, 110% 80%, 20% 80%)", accentColor: "border-green-600" },
        { text: "Vibe & Ambiance", icon: "Star", position: "top-[69%] md:top-[80%] left-0 md:-left-6", delay: "delay-[500ms]", accentClip: "polygon(-10% 20%, 80% 20%, 80% 110%, -10% 110%)", accentColor: "border-green-600" }
      ],
      eyebrow: "THE EXPERIENCE",
      headline: "Where the night glows green",
      body: "Long before you taste a thing, the glow finds you. Hand-made floral velvet, traditional ceramic lamps, and brick warmed to gold — the old city homes of Kamalia, reimagined for an evening out.",
      side: "left",
      tone: "dark",
      priority: true,
    },
    {
      images: [
        { src: "/ambiance/ambi (3).webp", alt: "Mojitos + napkin glass, dining room behind" },
        { src: "/ambiance/ambi (4).webp", alt: "Tandoori platter under the FLAVOURZ sign", insetDark: true }
      ],
      badges: [
        { text: "Signature of Taste", icon: "Flame", position: "top-[4%] md:top-[15%] left-[1%] md:-left-6", delay: "delay-[400ms]", accentClip: "polygon(-10% -10%, 80% -10%, 80% 80%, -10% 80%)", accentColor: "border-flame" },
        { text: "Finest Flavours", icon: "Leaf", position: "top-[69%] md:top-[80%] right-0 md:-right-6", delay: "delay-[500ms]", accentClip: "polygon(20% 20%, 110% 20%, 110% 110%, 20% 110%)", accentColor: "border-flame" }
      ],
      eyebrow: "THE TABLE",
      headline: "Fire, spice, and a little theatre",
      body: "Cool mint, a bowl to share, and conversation that loses track of time. Our charcoal-kissed platter arrives loud and generous — the dish people drive in from across Toba Tek Singh for.",
      side: "right",
      tone: "light",
    },
    {
      images: [
        { src: "/ambiance/ambi (6).webp", alt: "Courtyard chai under the umbrella at night" },
        { src: "/ambiance/ambi (5).webp", alt: "Iced matcha + crispy bites basket" }
      ],
      badges: [
        { text: "Perfectly Curated", icon: "Coffee", position: "top-[4%] md:top-[15%] right-0 md:-right-6", delay: "delay-[400ms]", accentClip: "polygon(20% -10%, 110% -10%, 110% 80%, 20% 80%)", accentColor: "border-green-600" },
        { text: "Serving Our Best", icon: "Clock", position: "top-[69%] md:top-[75%] left-0 md:-left-6", delay: "delay-[500ms]", accentClip: "polygon(-10% 20%, 80% 20%, 80% 110%, -10% 110%)", accentColor: "border-green-600" }
      ],
      eyebrow: "QUIET CORNERS",
      headline: "Slower afternoons to starlit nights",
      body: "An iced matcha in the afternoon, or a cup of chai in the garden with lights strung overhead. Tradition, the way it was meant to be tasted.",
      side: "left",
      tone: "dark",
    },
  ];

  return (
    <section id="story" aria-label="A tour of Flavourz Lounge" className="w-full flex flex-col overflow-hidden">
      {strips.map((strip, index) => (
        <React.Fragment key={index}>
          {index > 0 && <div className="w-full h-px bg-flame/10" />}
          <RevealStrip {...strip} prefersReducedMotion={prefersReducedMotion} />
        </React.Fragment>
      ))}

      {/* Closing Invitation */}
      <div className="w-full h-px bg-flame/20" />
      <div className="relative w-full min-h-[85svh] md:min-h-screen bg-cream text-ink py-14 md:py-16 flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[45vh] max-w-[640px] rounded-full bg-flame/12 blur-[100px] pointer-events-none"
        />
        {/* Brand Display on Black Artifacted Plaque with Flanking Diamonds */}
        <div className="relative z-10 flex items-center justify-center gap-1 sm:gap-2.5 mb-8 sm:mb-9 w-full max-w-2xl">
          {/* Left Diamond Ornament */}
          <svg
            viewBox="0 0 40 40"
            aria-hidden="true"
            className="w-5 h-5 sm:w-10 sm:h-10 shrink-0 drop-shadow-[0_8px_16px_rgba(10,10,11,0.22)]"
          >
            <polygon
              points="20,2 38,20 20,38 2,20"
              fill="#0A0A0B"
              stroke="#F5B301"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <polygon
              points="20,8 32,20 20,32 8,20"
              fill="none"
              stroke="#F5B301"
              strokeWidth="0.8"
              strokeOpacity="0.5"
            />
            <polygon points="20,16 24,20 20,24 16,20" fill="#F5B301" />
          </svg>

          {/* Center Pointed Black Plaque */}
          <div className="relative flex items-center justify-center px-6 sm:px-16 py-2 sm:py-3">
            <svg
              viewBox="0 0 600 160"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full drop-shadow-[0_14px_30px_rgba(10,10,11,0.26)]"
            >
              {/* Outer pointed hexagonal black plaque */}
              <polygon
                points="4,80 48,4 552,4 596,80 552,156 48,156"
                fill="#0A0A0B"
                stroke="#F5B301"
                strokeWidth="2.4"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              {/* Subtle inner gold artifacted frame */}
              <polygon
                points="14,80 54,12 546,12 586,80 546,148 54,148"
                fill="none"
                stroke="#F5B301"
                strokeWidth="1"
                strokeOpacity="0.4"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div className="relative z-10 w-[min(56vw,420px)] h-[min(20vw,138px)]">
              <Image
                src="/assets/heroheaading.png"
                alt="Flavourz Restaurant & Café"
                fill
                className="object-contain drop-shadow-[0_2px_16px_rgba(0,0,0,0.75)]"
                sizes="(max-width: 768px) 62vw, 420px"
              />
            </div>
          </div>

          {/* Right Diamond Ornament */}
          <svg
            viewBox="0 0 40 40"
            aria-hidden="true"
            className="w-5 h-5 sm:w-10 sm:h-10 shrink-0 drop-shadow-[0_8px_16px_rgba(10,10,11,0.22)]"
          >
            <polygon
              points="20,2 38,20 20,38 2,20"
              fill="#0A0A0B"
              stroke="#F5B301"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <polygon
              points="20,8 32,20 20,32 8,20"
              fill="none"
              stroke="#F5B301"
              strokeWidth="0.8"
              strokeOpacity="0.5"
            />
            <polygon points="20,16 24,20 20,24 16,20" fill="#F5B301" />
          </svg>
        </div>
        <h2 className="relative z-10 font-display text-[clamp(1.8rem,3vw,2.8rem)] text-ink mb-10 max-w-2xl leading-tight">
          A blend of luxury, taste, culture, and flavourful delights.
        </h2>
        <div className="relative z-10 flex flex-col sm:flex-row items-center gap-8">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-flame text-ink font-body font-bold text-sm uppercase tracking-widest rounded hover:bg-flame-bright transition-colors duration-200 shadow-[0_6px_20px_rgba(245,179,1,0.28)]"
          >
            Reserve your table
          </a>
          <Link
            href="/menu"
            className="font-body text-ink/75 hover:text-ink text-sm uppercase tracking-widest transition-colors duration-200 underline underline-offset-8 decoration-ink/30 hover:decoration-ink"
          >
            See the full menu
          </Link>
        </div>
      </div>
    </section>
  );
}
