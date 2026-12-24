import { Reveal } from "@/components/animations/reveal";

const AVAILABLE = ["Gemini", "OpenAI"];
const COMING_SOON = ["Claude", "DeepSeek"];

export function ModelAvailability() {
  return (
    <div className="mt-20 border-t border-border pt-8 sm:mt-28">
      <Reveal>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="max-w-sm">
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
              Model availability
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Start with the models available today and bring your own as your
              stack evolves. More providers are on the way.
            </p>
          </div>

          <dl className="grid gap-6 sm:grid-cols-3 sm:gap-8 lg:gap-10">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Available now
              </dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {AVAILABLE.map((model) => (
                  <span
                    key={model}
                    className="inline-flex h-8 items-center gap-2 rounded-full border border-brand/35 bg-brand-soft px-3.5 text-sm font-medium text-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-brand motion-safe:animate-pulse"
                    />
                    {model}
                  </span>
                ))}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Coming soon
              </dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {COMING_SOON.map((model) => (
                  <span
                    key={model}
                    className="inline-flex h-8 items-center gap-2 rounded-full border border-border px-3.5 text-sm text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full border border-muted motion-safe:animate-pulse"
                    />
                    {model}
                  </span>
                ))}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Flexibility
              </dt>
              <dd className="mt-3">
                <span className="inline-flex h-8 items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-sm font-medium text-foreground">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-brand-ink"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Bring Your Own Models
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </Reveal>
    </div>
  );
}
