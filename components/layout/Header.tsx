"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { GET_STARTED_URL, NAV_ITEMS } from "@/lib/site";

import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const restoreFocus = useRef(true);
  const lenis = useLenis();
  const close = (shouldRestoreFocus = true) => {
    restoreFocus.current = shouldRestoreFocus;
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const drawer = drawerRef.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawer) return;
      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.documentElement.style.overflow = "hidden";
    lenis?.stop();
    drawer
      ?.querySelector<HTMLElement>("a[href], button:not([disabled])")
      ?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = "";
      lenis?.start();
    };
  }, [open, lenis]);

  // Return focus to the trigger after the drawer closes, unless navigating.
  useEffect(() => {
    if (wasOpen.current && !open && restoreFocus.current) {
      menuButtonRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : !href.includes("#") && pathname.startsWith(href);

  return (
    <>
      <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
        <div
          className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-2xl border border-border px-4 backdrop-blur-md sm:px-5"
          style={{ backgroundColor: "var(--header-bg)" }}
        >
          <BrandLogo />

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative text-sm transition-colors hover:text-foreground ${
                      isActive(item.href)
                        ? "text-foreground"
                        : "text-muted"
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={GET_STARTED_URL}
              className="hidden h-9 items-center rounded-xl border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-brand/50 sm:inline-flex"
            >
              Get Started
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:border-brand/50 md:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
                className="h-5 w-5"
              >
                {open ? (
                  <path d="M6 6l12 12M18 6 6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              aria-hidden="true"
              onClick={() => close()}
              className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            />
            <motion.div
              id="mobile-navigation"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-4 top-20 rounded-2xl border border-border bg-surface p-3 shadow-[0_18px_48px_rgba(0,0,0,0.18)]"
            >
              <nav aria-label="Mobile">
                <ul className="flex flex-col">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => close(false)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base transition-colors hover:bg-surface-elevated ${
                          isActive(item.href)
                            ? "text-foreground"
                            : "text-muted"
                        }`}
                      >
                        {item.label}
                        {isActive(item.href) && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-brand"
                          />
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <a
                href={GET_STARTED_URL}
                onClick={() => close(false)}
                className="mt-2 flex h-11 items-center justify-center rounded-xl bg-brand text-sm font-semibold text-brand-foreground transition-[filter] hover:brightness-110"
              >
                Get Started
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
