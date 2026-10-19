"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [expertisesOpen, setExpertisesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sand-200/80 bg-sand-50/90 backdrop-blur-md">
      <Container className="flex h-[4.25rem] items-center justify-between gap-4">
        <Logo variant="primary" priority />

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 lg:flex"
        >
          {site.nav.primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-2 text-sm font-medium text-ocean-900 hover:bg-sand-200/70"
            >
              {item.label}
            </Link>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setExpertisesOpen(true)}
            onMouseLeave={() => setExpertisesOpen(false)}
          >
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium text-ocean-900 hover:bg-sand-200/70"
              aria-expanded={expertisesOpen}
              onClick={() => setExpertisesOpen((value) => !value)}
            >
              {site.nav.expertisesLabel}
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition",
                  expertisesOpen && "rotate-180",
                )}
              />
            </button>

            <div
              className={cn(
                "absolute left-0 top-full z-50 min-w-56 rounded-2xl border border-sand-200 bg-white p-2 shadow-lg shadow-ocean-900/10 transition",
                expertisesOpen
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-1 opacity-0",
              )}
            >
              {site.nav.expertises.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl px-3 py-2.5 text-sm text-ocean-900 hover:bg-sand-50"
                  onClick={() => setExpertisesOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {site.nav.secondary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-2 text-sm font-medium text-ocean-900 hover:bg-sand-200/70"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button href={site.nav.cta.href} className="hidden sm:inline-flex">
            {site.nav.cta.label}
          </Button>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
