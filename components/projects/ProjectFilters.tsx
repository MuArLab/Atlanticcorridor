"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function ProjectFilters() {
  const searchParams = useSearchParams();
  const active = searchParams.get("categorie") ?? "all";

  const filters = [
    { value: "all", label: site.projectsPage.filterAll, href: "/projets" },
    ...services.map((service) => ({
      value: service.slug,
      label: service.title,
      href: `/projets?categorie=${service.slug}`,
    })),
  ];

  return (
    <div
      className="flex flex-wrap gap-2"
      role="list"
      aria-label={site.nav.expertisesLabel}
    >
      {filters.map((filter) => {
        const isActive = active === filter.value;
        return (
          <Link
            key={filter.value}
            href={filter.href}
            role="listitem"
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition",
              isActive
                ? "bg-ocean-900 text-sand-50"
                : "bg-white text-ocean-900 ring-1 ring-sand-200 hover:bg-sand-200/60",
            )}
            aria-current={isActive ? "page" : undefined}
          >
            {filter.label}
          </Link>
        );
      })}
    </div>
  );
}
