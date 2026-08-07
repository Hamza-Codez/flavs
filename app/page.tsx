import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { Menu } from "@/components/sections/Menu";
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
        <Menu />
        <Deals />
        <Reel />
        <Reviews />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
