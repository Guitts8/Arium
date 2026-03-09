import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import { Hero } from "@/components/sections/Hero";
import { Positioning } from "@/components/sections/Positioning";
import { Method } from "@/components/sections/Method";
import { Systems } from "@/components/sections/Systems";
import { DeliveryStandard } from "@/components/sections/DeliveryStandard";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Positioning />
        <Method />
        <Systems />
        <DeliveryStandard />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
