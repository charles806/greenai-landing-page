import Image from "next/image";

export function HeroDashboard() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[2rem] bg-brand-soft blur-2xl sm:-inset-8"
      />

      <div className="overflow-hidden rounded-2xl border border-border bg-surface p-1.5 shadow-[0_28px_70px_-32px_rgba(11,20,16,0.35)] sm:rounded-[1.4rem] sm:p-2 dark:shadow-[0_32px_90px_-32px_rgba(0,0,0,0.85)]">
        <div className="flex h-8 items-center gap-1.5 px-2 sm:h-9 sm:px-3">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-muted/35" />
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-muted/35" />
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-muted/35" />
          <span className="ml-2 truncate font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[11px]">
            Green AI — Workspace
          </span>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-[#070B09] sm:rounded-2xl">
          <Image
            src="/images/hero/green-ai-dashboard.png"
            alt="Green AI workspace: an agent chat that generated a production Go logger beside the logger.go code panel"
            width={1440}
            height={776}
            preload
            fetchPriority="high"
            sizes="(min-width: 768px) 92vw, 100vw"
            className="h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
