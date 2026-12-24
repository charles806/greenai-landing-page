import { Reveal } from "@/components/animations/reveal";

const BYOK_POINTS = [
  {
    title: "You pay your provider",
    text: "Customers pay their model provider directly for their own model calls.",
  },
  {
    title: "No managed-token deduction",
    text: "Managed-model token credits are not deducted for customer-paid calls, unless an explicitly disclosed Green AI-billed service applies.",
  },
  {
    title: "Platform limits still apply",
    text: "Green AI still enforces platform-level limits and incurs its own infrastructure, orchestration, tools and storage costs.",
  },
];

export function BYOKExplanation() {
  return (
    <div className="mt-16 sm:mt-20">
      <Reveal distance={24}>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,var(--brand-soft),transparent_60%)]"
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-foreground">
                Bring your own key.
              </h3>
              <p className="mt-3 max-w-[38ch] text-sm leading-7 text-muted">
                BYOK lets you route model calls through your own provider
                account. It changes who bills you, not the platform rules.
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                BYOK is not unlimited usage.
              </p>
            </div>

            <ol className="grid gap-5 sm:grid-cols-3 lg:col-span-7">
              {BYOK_POINTS.map((point, index) => (
                <li key={point.title} className="flex flex-col">
                  <span
                    aria-hidden="true"
                    className="font-mono text-[11px] tracking-[0.16em] text-brand-ink"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="mt-3 text-sm font-semibold tracking-[-0.01em] text-foreground">
                    {point.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-5 text-muted">
                    {point.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
