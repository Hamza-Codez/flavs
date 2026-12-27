"use client";
import { useState } from "react";
import { REVIEWS } from "@/data/reviews";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONTACT } from "@/lib/constants";

export function Reviews() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? REVIEWS : REVIEWS.slice(0, 6);

  return (
    <section id="reviews" className="py-14 md:py-12 md:min-h-screen flex items-center bg-charcoal relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[30vh] bg-flame/5 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10 w-full">
        <Reveal>
          <SectionHeading
            eyebrow="Loved in Kamalia"
            title="4.2★ on Google"
            scriptAccent="Amazing"
            className="mb-5"
          />
        </Reveal>

        <Reveal delay={100} className="text-center mb-7">
          <a
            href={SITE_CONTACT.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-body text-grey text-sm hover:text-flame transition-colors group"
          >
            <svg className="w-4 h-4 text-flame shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <span className="group-hover:underline underline-offset-4">
              Based on 1,772 Google reviews
            </span>
          </a>
        </Reveal>

        {/* Mobile: horizontal snap-scroll; md+: 3-column grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 scrollbar-hide md:hidden">
          {REVIEWS.map((review, i) => (
            <div key={i} className="w-[84vw] max-w-[340px] shrink-0 snap-center">
              <ReviewCard {...review} avatarIndex={i} />
            </div>
          ))}
        </div>
        <p className="md:hidden text-center font-body text-[11px] uppercase tracking-[0.2em] text-grey/70 mt-1">
          Swipe reviews →
        </p>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {visible.map((review, i) => (
            <Reveal key={i} delay={60 + i * 35}>
              <ReviewCard {...review} avatarIndex={i} />
            </Reveal>
          ))}
        </div>

        {/* Load more (desktop only) */}
        {REVIEWS.length > 6 && (
          <Reveal delay={200} className="hidden md:flex mt-6 justify-center">
            <button
              onClick={() => setExpanded(!expanded)}
              className="font-body text-sm text-grey hover:text-flame transition-colors underline underline-offset-4"
            >
              {expanded ? "Show fewer" : `Read all ${REVIEWS.length} reviews`}
            </button>
          </Reveal>
        )}

        <Reveal delay={220} className="mt-6 text-center">
          <a
            href={SITE_CONTACT.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="font-body text-grey text-sm hover:text-flame transition-colors underline underline-offset-4"
          >
            Read all 1,772 reviews on Google →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
