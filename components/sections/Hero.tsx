"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

const VIDEOS = [
  "/assets/videos/bg3.mp4",
  "/assets/videos/bg4.mp4",
  "/assets/videos/bg5.mp4",
  "/assets/videos/bg6.mp4"
];

export function Hero() {
  const [activeVideo, setActiveVideo] = useState<1 | 2>(1);
  const [index1, setIndex1] = useState(0);
  const [index2, setIndex2] = useState(1);

  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);

  const handlePlayError = (e: any, label: string) => {
    if (e.name !== 'AbortError') {
      console.error(`${label} play error:`, e);
    }
  };

  const handleEnded1 = () => {
    setActiveVideo(2);
    if (video2Ref.current) {
      video2Ref.current.currentTime = 0;
      video2Ref.current.play().catch((e) => handlePlayError(e, "Video 2"));
    }
    setTimeout(() => {
      setIndex1((prev) => (prev + 2) % VIDEOS.length);
    }, 1000);
  };

  const handleEnded2 = () => {
    setActiveVideo(1);
    if (video1Ref.current) {
      video1Ref.current.currentTime = 0;
      video1Ref.current.play().catch((e) => handlePlayError(e, "Video 1"));
    }
    setTimeout(() => {
      setIndex2((prev) => (prev + 2) % VIDEOS.length);
    }, 1000);
  };

  const handleError1 = () => {
    console.error("Failed to load video 1:", VIDEOS[index1]);
    handleEnded1();
  };

  const handleError2 = () => {
    console.error("Failed to load video 2:", VIDEOS[index2]);
    handleEnded2();
  };

  // Play initial video on mount and handle tab visibility changes
  useEffect(() => {
    const playActive = () => {
      if (activeVideo === 1 && video1Ref.current) {
        video1Ref.current.play().catch((e) => handlePlayError(e, "Initial video 1"));
      } else if (activeVideo === 2 && video2Ref.current) {
        video2Ref.current.play().catch((e) => handlePlayError(e, "Active video 2"));
      }
    };

    // Attempt to play on mount/activeVideo change
    playActive();

    // Resume playing if tab was backgrounded and is now visible
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        playActive();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [activeVideo]);

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[600px] w-full flex items-end justify-center overflow-hidden bg-ink"
    >
      {/* Background poster — lounge night exterior fallback */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/lounge.webp"
          alt="Flavourz Lounge exterior at night"
          fill
          priority
          className="object-cover object-center opacity-50"
          sizes="100vw"
          quality={90}
        />
      </div>

      {/* Video Backgrounds */}
      <div className="absolute inset-0 z-0 bg-ink/50">
        <video
          ref={video1Ref}
          src={VIDEOS[index1]}
          muted
          playsInline
          preload="auto"
          suppressHydrationWarning
          onEnded={handleEnded1}
          onError={handleError1}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            activeVideo === 1 ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        />
        <video
          ref={video2Ref}
          src={VIDEOS[index2]}
          muted
          playsInline
          preload="auto"
          suppressHydrationWarning
          onEnded={handleEnded2}
          onError={handleError2}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            activeVideo === 2 ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-ink via-ink/40 to-ink/20 pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-ink/40 via-transparent to-transparent pointer-events-none" />

      {/* Ambient flame glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-flame/10 rounded-full blur-[120px] z-10 pointer-events-none" />

      {/* Foreground Content */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-4 pb-20 md:pb-28 text-center flex flex-col items-center">
        {/* Visually-hidden h1 — the page's single top-level heading for screen readers and SEO */}
        <h1 className="sr-only">Taste the Tradition — Flavourz Restaurant &amp; Café, Kamalia</h1>

        {/* Eyebrow */}
        <p
          className="font-body text-flame text-xs md:text-sm uppercase tracking-[0.18em] font-semibold mb-0 md:mb-6 animate-fade-in-up drop-shadow-md relative top-2 md:top-0"
          style={{ animationDelay: "0ms" }}
        >
          <span className="hidden md:inline">KAMALIA · TOBA TEK SINGH · LUXURY DINING</span>
          <span className="md:hidden">AN EXPERIENCE CLASS APART</span>
        </p>

        {/* Hero Heading Image with script overlap */}
        <div
          className="relative inline-block animate-fade-in-up"
          style={{ animationDelay: "120ms" }}
        >
          {/* heroheaading.png lockup */}
          <div className="relative top-4 md:top-20 w-[min(90vw,640px)] h-[min(52vw,370px)]">
            <Image
              src="/assets/heroheaading.png"
              alt="Taste the Tradition — Flavourz"
              fill
              priority
              className="object-contain drop-shadow-[0_4px_32px_rgba(0,0,0,0.8)]"
              sizes="(max-width: 768px) 90vw, 640px"
            />
          </div>
        </div>

        {/* Subline */}
        <p
          className="font-body text-cream/85 text-[clamp(0.9rem,1.6vw,1.1rem)] max-w-xl mx-auto mt-6 leading-relaxed animate-fade-in-up drop-shadow-sm px-4 md:px-0"
          style={{ animationDelay: "260ms" }}
        >
          From irresistible pizzas and loaded shawarmas to juicy burgers, sizzling BBQ, and authentic Desi delights - we serve flavors you'll keep coming back for.
        </p>

        {/* CTAs */}
        <div
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up w-full"
          style={{ animationDelay: "380ms" }}
        >
          <Button href="https://wa.me/923406422715" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto min-w-[160px]">Order Now</Button>
          <Button href="/menu" variant="outline" className="w-full sm:w-auto min-w-[160px]">
            View Menu
          </Button>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <a
          href="#story"
          className="text-cream/50 hover:text-flame transition-colors p-2 block"
          aria-label="Scroll down"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
