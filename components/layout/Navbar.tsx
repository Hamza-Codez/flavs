"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppUrl } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "Deals", href: "/#deals" },
  { label: "Story", href: "/#story" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active homepage section via IntersectionObserver (zero scroll-time layout reflow)
  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = NAV_LINKS.filter((l) => l.href.startsWith("/#")).map(
      (link) => link.href.substring(2)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  const currentSection = pathname === "/" ? activeSection : "";

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-ink/95 backdrop-blur-md border-b border-line py-3"
            : "bg-ink border-b border-line/60 py-3.5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 max-w-7xl flex items-center justify-between">
          <Link
            href="/"
            className="relative z-50 flex items-center gap-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="relative w-36 h-11 md:w-48 md:h-14">
              <Image
                src="/assets/logoflvr.png"
                alt="Flavourz Logo"
                fill
                priority
                className="object-contain object-left"
                sizes="(max-width: 768px) 144px, 192px"
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/menu"
                    ? pathname === "/menu"
                    : pathname === "/" && currentSection === link.href.substring(2);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`font-body font-semibold text-sm transition-colors relative group ${
                        isActive ? "text-flame" : "text-cream hover:text-flame"
                      }`}
                    >
                      {link.label}
                      <span
                        className={`absolute -bottom-1 left-0 h-0.5 bg-flame transition-all duration-300 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Button
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 text-sm font-semibold tracking-wide rounded-full shadow-sm"
            >
              Order Now
            </Button>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden relative z-50 p-2 text-cream focus-visible:outline-2 focus-visible:outline focus-visible:outline-flame focus-visible:rounded"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            type="button"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "rotate-45 translate-y-2.5" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-40 bg-ink transition-transform duration-500 ease-out md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-full pt-24 pb-8 px-6">
          <nav aria-label="Mobile navigation links" className="flex-1 flex flex-col justify-center gap-8">
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-2xl font-display text-cream tracking-wide transition-all duration-300 transform ${
                  isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${100 + i * 50}ms` }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div
            className={`w-full transition-all duration-300 transform ${
              isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <Button
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-base py-3 rounded-full font-semibold tracking-wider"
            >
              Order Now
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
