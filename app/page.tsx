import { Features } from "@/components/sections/home/Features";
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
    </main>
  );
}
