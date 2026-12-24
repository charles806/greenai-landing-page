import { Reveal } from "@/components/animations/reveal";

type WorkflowStepsProps = {
  activeStage: 1 | 2 | 3;
};

const STAGES = [
  {
    number: "01",
    title: "Choose what you want to do",
    text: "Pick one of five capabilities to load it into the workspace.",
  },
  {
    number: "02",
    title: "Work with Green AI",
    text: "Write your own prompt and send it to the workspace.",
  },
  {
    number: "03",
    title: "Create, explore and refine",
    text: "Watch a sample response take shape, then try another prompt.",
  },
] as const;

export function WorkflowSteps({ activeStage }: WorkflowStepsProps) {
  return (
    <ol className="grid gap-6 sm:grid-cols-3 sm:gap-5">
      {STAGES.map((stage, index) => {
        const reached = index + 1 <= activeStage;
        const current = index + 1 === activeStage;
        return (
          <li key={stage.number}>
            <Reveal delay={0.08 * index} distance={16}>
              <div className="flex items-baseline gap-3">
                <span
                  className={`font-mono text-[11px] tracking-[0.16em] transition-colors ${
                    reached ? "text-brand-ink" : "text-muted"
                  }`}
                >
                  {stage.number}
                </span>
                <div className="h-px flex-1 bg-border" aria-hidden="true" />
                {current && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-ink">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-brand motion-safe:animate-pulse"
                    />
                    Now
                  </span>
                )}
              </div>
              <h3
                className={`mt-3 text-[15px] font-semibold tracking-[-0.01em] transition-colors ${
                  reached ? "text-foreground" : "text-muted"
                }`}
              >
                {stage.title}
              </h3>
              <p className="mt-1.5 max-w-[34ch] text-sm leading-6 text-muted">
                {stage.text}
              </p>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
