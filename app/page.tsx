import { Hero } from "@/components/sections/home/Hero";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />

      <section id="features" className="scroll-mt-24 border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
            Features
          </h2>
          <p className="mt-4 max-w-[46ch] text-muted">
            The full features section lands here next.
          </p>
        </div>
      </section>
    </main>
  );
}
