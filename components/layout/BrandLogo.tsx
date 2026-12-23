import Link from "next/link";
import Image from "next/image";
import logoImage from "../../public/logo.png";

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
      <Image src={logoImage} alt="Logo" />
      <span className="text-[15px] font-semibold tracking-[-0.01em] text-foreground">
        Green<span className="text-brand-ink"> AI</span>
      </span>
    </Link>
  );
}
