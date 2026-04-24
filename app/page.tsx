import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Features } from "@/components/Features";
import { DiffDemo } from "@/components/DiffDemo";
import { SelfHost } from "@/components/SelfHost";
import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <DiffDemo />
      <SelfHost />
      <Pricing />
      <Footer />
    </main>
  );
}
