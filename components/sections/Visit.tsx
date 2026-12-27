"use client";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONTACT } from "@/lib/constants";

export function Visit() {
  const [showMap, setShowMap] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="py-14 md:py-16 md:min-h-screen flex items-center bg-cream text-ink relative overflow-hidden" ref={ref}>
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[45vh] max-w-[680px] rounded-full bg-flame/12 blur-[110px] pointer-events-none"
      />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10 w-full">
        <Reveal>
          <SectionHeading eyebrow="Location & Hours" title="Visit Us" tone="light" className="mb-8" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Map — slightly smaller, balanced 6/12 */}
          <Reveal
            delay={100}
            className="lg:col-span-6 w-full h-[270px] md:h-[340px] rounded-2xl overflow-hidden border border-flame/40 shadow-[0_16px_38px_rgba(10,10,11,0.16)] bg-ink relative group"
          >
            {showMap ? (
              <a 
                href={SITE_CONTACT.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="block w-full h-full relative"
              >
                <iframe
                  src="https://maps.google.com/maps?q=30.7298984,72.6513551&t=&z=17&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(80%)" }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Flavourz Restaurant location on Google Maps"
                  className="pointer-events-none transition-transform duration-[1.5s] group-hover:scale-105"
                />
                
                {/* Custom Yellow Pointer Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {/* Subtle pulsing background glow */}
                  <div className="absolute w-32 h-32 bg-flame/20 rounded-full blur-2xl animate-pulse" />
                  
                  {/* The Pointer */}
                  <div className="relative -mt-10 flex flex-col items-center animate-bounce">
                    <svg className="w-14 h-14 text-flame drop-shadow-[0_10px_10px_rgba(0,0,0,0.6)]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    {/* Shadow underneath */}
                    <div className="w-8 h-2 bg-black/50 rounded-[100%] blur-[3px] mt-1" />
                  </div>
                </div>

                {/* Hover overlay text */}
                <div className="absolute inset-0 bg-ink/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none">
                  <span className="font-body text-cream text-xs uppercase tracking-[0.2em] font-semibold border border-flame/50 bg-ink/90 px-8 py-4 rounded-full backdrop-blur-md shadow-2xl">
                    Open in Google Maps
                  </span>
                </div>
              </a>
            ) : (
              <div className="flex w-full h-full items-center justify-center text-grey font-body text-sm animate-pulse">Loading map…</div>
            )}
          </Reveal>

          {/* Info — 6/12 split into 2 side-by-side columns */}
          <Reveal delay={200} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 items-start text-black">
            {/* Left info column: Address + Hours */}
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="font-body text-xs uppercase tracking-[0.15em] text-black font-bold mb-2">
                  Address
                </h3>
                <address className="font-body text-black text-base not-italic leading-relaxed">
                  Chichawatni Rd,<br />
                  Kamalia, District Toba Tek Singh,<br />
                  Pakistan
                </address>
              </div>

              <div>
                <h3 className="font-body text-xs uppercase tracking-[0.15em] text-black font-bold mb-2">
                  Hours
                </h3>
                <p className="font-body text-black text-base font-semibold">
                  11:00 AM – 12:00 Midnight
                </p>
                <p className="font-body text-black font-medium text-sm mt-1">Open Daily · Free Delivery</p>
              </div>
            </div>

            {/* Right info column: Call to Order + Follow Us */}
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="font-body text-xs uppercase tracking-[0.15em] text-black font-bold mb-2">
                  Call to Order
                </h3>
                <ul className="space-y-2">
                  {SITE_CONTACT.phones.map((p) => (
                    <li key={p.tel}>
                      <a
                        href={`tel:${p.tel}`}
                        className="font-body text-black hover:text-flame transition-colors text-base py-0.5 flex items-center gap-2 group"
                      >
                        <svg className="w-4 h-4 text-flame shrink-0 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                        </svg>
                        <span>
                          {p.label && <span className="text-black font-semibold mr-1">{p.label}:</span>}
                          {p.number}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-body text-xs uppercase tracking-[0.15em] text-black font-bold mb-2">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  <a
                    href={SITE_CONTACT.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-black hover:text-flame transition-colors font-body text-sm font-medium group"
                  >
                    <svg className="w-5 h-5 text-flame shrink-0 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                    </svg>
                    Facebook
                  </a>
                  <a
                    href={SITE_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-black hover:text-flame transition-colors font-body text-sm font-medium group"
                  >
                    <svg className="w-5 h-5 text-flame shrink-0 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                    </svg>
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
