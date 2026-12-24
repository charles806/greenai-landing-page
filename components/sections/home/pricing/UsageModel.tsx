import { Reveal } from "@/components/animations/reveal";

import { USAGE_LAYERS } from "./pricingData";

export function UsageModel() {
  return (
    <div className="mt-20 sm:mt-28">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <h3 className="max-w-[18ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-foreground">
            How usage is metered.
          </h3>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-5">
          <p className="max-w-[44ch] text-[15px] leading-7 text-muted">
            A subscription sets your plan. Consumption is metered separately,
            so the price alone does not determine how much you can run.
          </p>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {USAGE_LAYERS.map((layer, index) => (
          <Reveal key={layer.index} delay={0.08 * index} distance={24} className="h-full">
            <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6">
              <span
                aria-hidden="true"
                className="font-mono text-[11px] tracking-[0.16em] text-brand-ink"
              >
                {layer.index}
              </span>
              <h4 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-foreground">
                {layer.title}
              </h4>
              <p className="mt-2 text-sm leading-6 text-muted">
                {layer.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {layer.items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex h-7 items-center rounded-full border border-border bg-background px-3 text-xs text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-auto pt-6 text-xs leading-5 text-muted">
                {layer.note}
              </p>
            </article>
          </Reveal>
        ))}

        <Reveal delay={0.16} distance={24} className="h-full">
          <article className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-foreground p-6 text-background">
            <span
              aria-hidden="true"
              className="font-mono text-[11px] tracking-[0.16em] text-background/55"
            >
              03
            </span>
            <h4 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-background">
              Bring your own key
            </h4>
            <p className="mt-2 text-sm leading-6 text-background/70">
              Point Green AI at your own model-provider credentials. Your
              provider bills you directly for those calls.
            </p>
            <p className="mt-auto pt-6 text-xs leading-5 text-background/60">
              Platform limits still apply. See below for how BYOK billing works.
            </p>
          </article>
        </Reveal>
      </div>
    </div>
  );
}
