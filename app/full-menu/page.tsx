"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

const PAGES = [
  { label: "Food Menu", src: "/assets/menu1.jpeg", download: "Flavourz_Menu_Page_1.jpeg" },
  { label: "Deals & Broast", src: "/assets/menu2.jpeg", download: "Flavourz_Menu_Page_2.jpeg" },
];

export default function FullMenuPage() {
  const [activePage, setActivePage] = useState(0);

  const next = useCallback(() => setActivePage((p) => (p + 1) % PAGES.length), []);
  const prev = useCallback(() => setActivePage((p) => (p - 1 + PAGES.length) % PAGES.length), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { 
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const current = PAGES[activePage];

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col w-full pt-24 sm:pt-32 pb-12 sm:pb-16 px-4 md:px-8 max-w-7xl mx-auto min-h-[calc(100vh-200px)]">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-5">
          <div>
            <h1 className="font-display text-flame text-3xl sm:text-4xl md:text-5xl tracking-tight">Full Menu</h1>
            <p className="font-body text-grey mt-2 text-base sm:text-lg">
              {current.label} <span className="text-cream ml-2 font-medium">({activePage + 1} / {PAGES.length})</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
             <Link href="/" className="font-body text-grey hover:text-cream text-xs sm:text-sm uppercase tracking-widest underline underline-offset-4 transition-colors">
               Back to Home
             </Link>
             <a href={current.src} download={current.download}>
                <Button className="px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide rounded-full shadow-sm">
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    <span>Download Page</span>
                  </span>
                </Button>
             </a>
          </div>
        </div>

        {/* Touch-friendly Page Switcher Pills */}
        <div className="flex items-center gap-2 mb-4">
          {PAGES.map((page, idx) => (
            <button
              key={page.label}
              type="button"
              onClick={() => setActivePage(idx)}
              className={`px-4 py-1.5 rounded-full font-body text-xs sm:text-sm font-semibold transition-all border cursor-pointer ${
                activePage === idx
                  ? "bg-flame border-flame text-ink shadow-sm"
                  : "bg-charcoal border-line text-cream/80 hover:border-flame/50 hover:text-flame"
              }`}
            >
              {page.label}
            </button>
          ))}
        </div>

        {/* Image Viewer Layout */}
        <div className="relative w-full flex-1 bg-charcoal rounded-2xl border border-line/30 flex items-center justify-center overflow-hidden min-h-[65vh] md:min-h-[75vh] shadow-2xl">
          <Image
            src={current.src}
            alt={current.label}
            fill
            className="object-contain p-2 md:p-8"
            quality={100}
            priority
          />
          
          {/* Nav Controls */}
          <div className="absolute inset-y-0 left-2 md:left-6 flex items-center pointer-events-none">
            <button 
              onClick={prev}
              className="pointer-events-auto p-3 md:p-4 rounded-full bg-ink/80 text-cream hover:bg-flame hover:text-ink hover:scale-105 backdrop-blur shadow-lg transition-all border border-line/30"
              aria-label="Previous page"
            >
              <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
          </div>
          <div className="absolute inset-y-0 right-2 md:right-6 flex items-center pointer-events-none">
            <button 
              onClick={next}
              className="pointer-events-auto p-3 md:p-4 rounded-full bg-ink/80 text-cream hover:bg-flame hover:text-ink hover:scale-105 backdrop-blur shadow-lg transition-all border border-line/30"
              aria-label="Next page"
            >
              <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
