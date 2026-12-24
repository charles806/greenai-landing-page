import Link from "next/link";
import { cacheLife } from "next/cache";

import { FOOTER_SECTIONS, GET_STARTED_URL } from "@/lib/site";

import { BrandLogo } from "./BrandLogo";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <BrandLogo />
            <p className="mt-4 max-w-[28ch] text-sm leading-6 text-muted">
              Research, write, code, create images and learn in one AI-powered
              workspace.
            </p>
            <a
              href={GET_STARTED_URL}
              className="mt-5 inline-flex h-9 items-center rounded-xl bg-brand px-4 text-sm font-semibold text-brand-foreground transition-[filter] hover:brightness-110"
            >
              Get Started
            </a>
          </div>

          {FOOTER_SECTIONS.map((section) => (
            <nav key={section.title} aria-label={section.title}>
              <h2 className="text-sm font-medium text-foreground">
                {section.title}
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 border-t border-border pt-8 sm:mt-20">
          <BrandLogo variant="display" />
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
          <p>© {year} Green AI. All rights reserved.</p>
          <p>Creative intelligence, built for responsible growth.</p>
        </div>
      </div>
    </footer>
  );
}
