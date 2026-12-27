"use client";

import { useId, useEffect, useRef } from "react";

const PATTERN_WIDTH = 300;
const SPEED_PX_PER_SEC = 24; // slow, subtle right-to-left glide

export function MotifStrip({
  className = "",
  animate = false,
}: {
  className?: string;
  animate?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!animate) return;

    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();
    let offset = 0;

    const tick = (now: number) => {
      if (!isVisible || document.visibilityState !== "visible") {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      offset = (offset + dt * SPEED_PX_PER_SEC) % PATTERN_WIDTH;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!rafId && isVisible && document.visibilityState === "visible") {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) start();
        else stop();
      },
      { threshold: 0 }
    );

    if (wrapperRef.current) observer.observe(wrapperRef.current);

    const onVisibility = () => {
      if (document.visibilityState === "visible") start();
      else stop();
    };

    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [animate]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={`w-full overflow-hidden select-none bg-ink ${className}`}
    >
      <div
        ref={trackRef}
        className="will-change-transform"
        style={animate ? { width: `calc(100% + ${PATTERN_WIDTH}px)` } : { width: "100%" }}
      >
        <svg
          className="w-full h-7 block"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* 3D pop shadow */}
            <filter id={`gem-shadow-${id}`} x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="1.4" stdDeviation="1.1" floodColor="#000000" floodOpacity="0.95" />
              <feDropShadow dx="0" dy="0" stdDeviation="1.2" floodColor="#F5B301" floodOpacity="0.35" />
            </filter>

            {/* 3D beveled gold facet gradients */}
            <linearGradient id={`facet-tl-${id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF6C2" />
              <stop offset="100%" stopColor="#F5B301" />
            </linearGradient>
            <linearGradient id={`facet-tr-${id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFD24C" />
              <stop offset="100%" stopColor="#C98800" />
            </linearGradient>
            <linearGradient id={`facet-bl-${id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#B87A00" />
              <stop offset="100%" stopColor="#5C3A00" />
            </linearGradient>
            <linearGradient id={`facet-br-${id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8A5A00" />
              <stop offset="100%" stopColor="#3B2400" />
            </linearGradient>
            <radialGradient id={`core-${id}`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#3A3A40" />
              <stop offset="65%" stopColor="#121215" />
              <stop offset="100%" stopColor="#050506" />
            </radialGradient>

            <pattern
              id={`motif-${id}`}
              width={PATTERN_WIDTH}
              height="28"
              patternUnits="userSpaceOnUse"
            >
              {/* Mini Popping 3D Faceted Diamond Stud (11x11) */}
              <g transform="translate(14, 8.5)" filter={`url(#gem-shadow-${id})`}>
                {/* 4 Beveled 3D Gold Facets */}
                <polygon points="5.5,0 5.5,5.5 0,5.5" fill={`url(#facet-tl-${id})`} />
                <polygon points="5.5,0 11,5.5 5.5,5.5" fill={`url(#facet-tr-${id})`} />
                <polygon points="0,5.5 5.5,5.5 5.5,11" fill={`url(#facet-bl-${id})`} />
                <polygon points="11,5.5 5.5,11 5.5,5.5" fill={`url(#facet-br-${id})`} />

                {/* Raised Inner Obsidian Table */}
                <polygon
                  points="5.5,2.2 8.8,5.5 5.5,8.8 2.2,5.5"
                  fill={`url(#core-${id})`}
                  stroke="#FFE680"
                  strokeWidth="0.35"
                  strokeOpacity="0.85"
                />

                {/* Center Gold Stud + Specular Glint */}
                <polygon points="5.5,4.1 6.9,5.5 5.5,6.9 4.1,5.5" fill="#F5B301" />
                <circle cx="4.8" cy="4.6" r="0.55" fill="#FFFFFF" opacity="0.9" />
              </g>

              {/* Slim Pure-White French Calligraphy "Flavourz" */}
              <text
                x="170"
                y="18.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fillOpacity="1"
                fontSize="13.5"
                fontWeight="400"
                fontFamily="var(--font-script), cursive"
                letterSpacing="0.04em"
              >
                Flavourz
              </text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#motif-${id})`} />
        </svg>
      </div>
    </div>
  );
}
