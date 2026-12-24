import { HeroActions } from "./HeroActions";
import { HeroContent } from "./HeroContent";
import { HeroDashboardShowcase } from "./HeroDashboardShowcase";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-10 md:pb-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[110vh] bg-[radial-gradient(60%_50%_at_50%_0%,var(--brand-soft),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[80vh] opacity-70"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-14 sm:px-8 sm:pt-20 lg:pt-24">
        <HeroContent />
        <HeroActions />
      </div>

      <HeroDashboardShowcase />
    </section>
  );
}
