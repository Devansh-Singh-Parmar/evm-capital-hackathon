import { Backdrop } from "@/components/effects/Backdrop";
import { CursorGlow } from "@/components/effects/CursorGlow";
import { Nav } from "@/components/Nav";
import { Marquee } from "@/components/Marquee";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Tracks } from "@/components/sections/Tracks";
import { Schedule } from "@/components/sections/Schedule";
import { Sponsors } from "@/components/sections/Sponsors";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <>
      <Backdrop />
      <CursorGlow />
      <Nav />

      <div className="relative z-[2]">
        <Hero />
        <Marquee />
        <About />
        <Tracks />
        <Schedule />
        <Sponsors />
        <Faq />
        <FinalCta />
        <Footer />
      </div>
    </>
  );
}
