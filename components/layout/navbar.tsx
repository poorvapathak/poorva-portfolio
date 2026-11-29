"use client";

import { MenuIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function Navbar({ name }: { name: string }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [heroVisible, setHeroVisible] = useState(true);
  // The menu remembers the page it was opened on, so it closes itself on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null);

  // On the home page the brand stays hidden until the big hero name scrolls away.
  useEffect(() => {
    if (!isHome) return;
    const target = document.getElementById("hero-name");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), {
      rootMargin: "-64px 0px 0px 0px",
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [isHome]);

  // Close the mobile menu on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const showBrand = !isHome || !heroVisible;

  return (
    <header className="no-print fixed top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <nav aria-label="Main" className="container flex h-16 items-center justify-between">
        <Link
          href="/"
          className={cn(
            "font-serif text-xl font-bold transition-opacity duration-300 hover:text-primary",
            showBrand ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          tabIndex={showBrand ? 0 : -1}
          aria-hidden={!showBrand}
        >
          {name}
        </Link>

        <div className="flex items-center gap-1">
          <ul className="hidden items-center gap-5 xl:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded px-1 text-sm font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <span className="ml-3 hidden h-5 w-px bg-border xl:block" aria-hidden />
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <XIcon size={20} aria-hidden /> : <MenuIcon size={20} aria-hidden />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "grid border-border bg-background transition-[grid-template-rows] duration-300 xl:hidden",
          open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]",
        )}
      >
        <ul className="container overflow-hidden" inert={!open}>
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="border-b border-border/60 last:border-b-0">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center font-serif text-lg font-semibold transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
