import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Menu } from "@/components/sections/Menu";

export const metadata = {
  title: "Signature Menu - Flavourz Restaurant & Café",
  description: "Explore our signature menu featuring irresistible pizzas, loaded shawarmas, juicy burgers, sizzling BBQ, and authentic Desi delights.",
};

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col w-full overflow-x-hidden min-h-screen bg-charcoal pt-16 md:pt-24">
        <Menu />
      </main>
      <Footer />
    </>
  );
}
