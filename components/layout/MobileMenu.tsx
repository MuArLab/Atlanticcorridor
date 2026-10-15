"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-ocean-900/10 bg-white text-ocean-900"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">
          {open ? "Fermer le menu" : "Ouvrir le menu"}
        </span>
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <div
        id={panelId}
        className={cn(
          "fixed inset-x-0 top-[4.25rem] z-40 border-t border-sand-200 bg-sand-50 px-4 py-6 shadow-lg transition",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
          {[...site.nav.primary, ...site.nav.secondary].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-3 text-base font-medium text-ocean-900 hover:bg-sand-200/70"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          <p className="mt-3 px-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {site.nav.expertisesLabel}
          </p>
          {site.nav.expertises.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-3 text-base text-ocean-900 hover:bg-sand-200/70"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          <div className="mt-4" onClick={() => setOpen(false)}>
            <Button href={site.nav.cta.href} className="w-full">
              {site.nav.cta.label}
            </Button>
          </div>
        </nav>
      </div>
    </div>
  );
}
