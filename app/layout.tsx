import type { Metadata } from "next";
import { Marcellus, Manrope, Great_Vibes } from "next/font/google";
import "./globals.css";

const displayFont = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const scriptFont = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.flavourz.pk"),
  title: "Flavourz Restaurant & Café",
  description: "A Spacious Luxury Restaurant Experience in Kamalia. From irresistible pizzas and loaded shawarmas to juicy burgers, sizzling BBQ, and authentic Desi delights - we serve flavors you'll keep coming back for.",
  openGraph: {
    images: [{ url: "/images/ambiance/lounge.webp" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${displayFont.variable} ${bodyFont.variable} ${scriptFont.variable} scroll-smooth overflow-x-hidden`}
    >
      <body className="font-body bg-ink text-cream antialiased min-h-screen flex flex-col selection:bg-flame/30 selection:text-flame-bright overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
