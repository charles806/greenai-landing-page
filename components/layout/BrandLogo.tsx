import Link from "next/link";

interface BrandLogoProps {
  className?: string;
  href?: string;
  variant?: "default" | "display";
}

export function BrandLogo({
  className = "",
  href = "/",
  variant = "default",
}: BrandLogoProps) {
  if (variant === "display") {
    return (
      <Link
        href={href}
        aria-label="Green AI home"
        className={`block rounded-md text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${className}`}
      >
        <span className="block whitespace-nowrap text-[clamp(4rem,17vw,13rem)] font-semibold leading-[0.85] tracking-[-0.04em] text-brand-ink">
          green ai
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      aria-label="Green AI home"
      className={`inline-flex shrink-0 items-center gap-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${className}`}
    >
      {/* Replace this placeholder mark with the final Green AI SVG or image. */}
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="h-7 w-7 shrink-0"
      >
        <rect width="32" height="32" rx="10" fill="var(--brand)" />
        <path
          d="M9 22c0-7 5.5-12.5 13-12.5h1.5V11c0 7-5.5 12.5-13 12.5H9V22Z"
          fill="var(--brand-foreground)"
        />
        <path
          d="M10.5 21.5 19.5 12.5"
          stroke="var(--brand)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[15px] font-semibold tracking-[-0.01em] text-foreground">
        Green<span className="text-brand-ink"> AI</span>
      </span>
    </Link>
  );
}
