import { Features } from "@/components/sections/home/Features";
import { Hero } from "@/components/sections/home/Hero";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Features />
    </main>
  );
}
