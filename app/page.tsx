import { FAQ } from "@/components/sections/home/FAQ";
import { Features } from "@/components/sections/home/Features";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { Hero } from "@/components/sections/home/Hero";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { ModelEcosystem } from "@/components/sections/home/ModelEcosystem";
import { PricingPreview } from "@/components/sections/home/PricingPreview";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Features />
      <ModelEcosystem />
      <HowItWorks />
      <PricingPreview />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
