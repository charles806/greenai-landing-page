import { Features } from "@/components/sections/home/Features";
import { Hero } from "@/components/sections/home/Hero";
import { ModelEcosystem } from "@/components/sections/home/ModelEcosystem";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Features />
      <ModelEcosystem />
    </main>
  );
}
