import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { Deals } from "@/components/sections/Deals";
import { Reel } from "@/components/sections/Reel";
import { Reviews } from "@/components/sections/Reviews";
import { Visit } from "@/components/sections/Visit";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 flex flex-col w-full overflow-x-hidden">
        <Hero />
        <Story />
        <Deals />
        <Reel />
        <Reviews />
        <Visit />
      </main>
      <Footer />

      {/* Floating Full Menu Button (bottom-right corner) */}
      <Link
        href="/full-menu"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-ink/95 backdrop-blur-md border border-flame/60 text-flame hover:bg-flame hover:text-ink font-body font-semibold text-xs sm:text-sm tracking-wide shadow-[0_10px_28px_rgba(0,0,0,0.45),0_0_16px_rgba(245,179,1,0.2)] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
      >
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        <span>Full Menu</span>
      </Link>
    </>
  );
}
