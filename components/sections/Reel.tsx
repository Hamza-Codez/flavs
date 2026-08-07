"use client";
import { useEffect, useRef, useState } from "react";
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
  const [displayedReels, setDisplayedReels] = useState<string[]>(REELS);

  useEffect(() => {
    // Shuffle all 6 videos on client-side
    const shuffled = [...REELS].sort(() => 0.5 - Math.random());
    setDisplayedReels(shuffled);
  }, []);

  useEffect(() => {
    // Play video when it comes into view, pause when it leaves
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      const videos = containerRef.current.querySelectorAll("video");
      videos.forEach((video) => observer.observe(video));
    }
    return () => observer.disconnect();
  }, [displayedReels]);

  return (
    <section className="py-24 bg-ink relative overflow-hidden">
      <div className="absolute inset-0 bg-flame-glow opacity-20" />
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center">
        <Reveal>
          <h2 className="font-script text-flame text-[clamp(3rem,8vw,5rem)] text-center mb-12 rotate-[-2deg] drop-shadow-[0_0_12px_var(--color-flame-glow)]">
            See us in action
          </h2>
        </Reveal>
        
        <div 
          ref={containerRef}
          className="w-full min-w-0 max-w-6xl flex overflow-x-auto snap-x snap-mandatory gap-8 md:gap-16 pb-8 md:justify-center [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {displayedReels.map((src, index) => (
            <Reveal 
              key={`${src}-${index}`} 
              delay={100 * (index % 3)} 
              className={`snap-center shrink-0 w-[280px] sm:w-[320px] h-[500px] sm:h-[570px] bg-charcoal rounded-3xl overflow-hidden border border-line shadow-2xl relative group ${index >= 3 ? 'md:hidden' : ''}`}
            >
              <video 
                src={src} 
                muted 
                loop 
                playsInline
                preload="metadata"
                suppressHydrationWarning
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent pointer-events-none opacity-60" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
