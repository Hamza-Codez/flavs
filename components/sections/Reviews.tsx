"use client";
import { useState } from "react";
import { REVIEWS } from "@/data/reviews";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { Reveal } from "@/components/ui/Reveal";

export function Reviews() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? REVIEWS : REVIEWS.slice(0, 6);

  return (
    <section id="reviews" className="py-24 bg-charcoal relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[30vh] bg-flame/5 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <Reveal>
          <SectionHeading
            eyebrow="Loved in Kamalia"
            title="4.2★ on Google"
            scriptAccent="Amazing"
          />
        </Reveal>

        <Reveal delay={100} className="text-center -mt-6 mb-12">
          <a
            href="https://www.google.com/maps/place/Flavourz+Restaurant+%26+Cafe"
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

        {/* Mobile: horizontal snap-scroll; md+: masonry grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-6 -mx-4 px-4 scrollbar-hide md:hidden">
          {REVIEWS.map((review, i) => (
            <div key={i} className="w-[85vw] shrink-0 snap-center">
              <ReviewCard {...review} />
            </div>
          ))}
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((review, i) => (
            <Reveal key={i} delay={80 + i * 40}>
              <ReviewCard {...review} />
            </Reveal>
          ))}
        </div>

        {/* Load more (desktop only) */}
        {REVIEWS.length > 6 && (
          <Reveal delay={200} className="hidden md:flex mt-10 justify-center">
            <button
              onClick={() => setExpanded(!expanded)}
              className="font-body text-sm text-grey hover:text-flame transition-colors underline underline-offset-4"
            >
              {expanded ? "Show fewer" : `Read all ${REVIEWS.length} reviews`}
            </button>
          </Reveal>
        )}

        <Reveal delay={250} className="mt-10 text-center">
          <a
            href="https://www.google.com/maps/place/Flavourz+Restaurant+%26+Cafe"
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
