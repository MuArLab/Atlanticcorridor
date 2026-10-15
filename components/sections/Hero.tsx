import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type HeroProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  tags?: string[];
  className?: string;
  compact?: boolean;
};

export function Hero({
  eyebrow,
  title,
  description,
  actions,
  tags,
  className,
  compact,
}: HeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-ocean-900 via-ocean-700 to-lagoon-500 text-sand-50",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 85%, rgba(201,139,60,0.35), transparent 40%), radial-gradient(circle at 85% 20%, rgba(250,246,239,0.18), transparent 35%)",
        }}
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-full text-sand-50/10"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path
          d="M0 40C240 80 480 0 720 30C960 60 1200 80 1440 30V80H0V40Z"
          fill="currentColor"
        />
      </svg>

      <Container
        className={cn(
          "relative z-10",
          compact ? "py-14 sm:py-16" : "py-16 sm:py-24",
        )}
      >
        {eyebrow ? (
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-sand-200">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-3xl font-serif text-4xl leading-tight sm:text-5xl lg:text-[3.25rem]">
          {title}
        </h1>
        {description ? (
          <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-sand-200">
            {description}
          </div>
        ) : null}
        {actions ? (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>
        ) : null}
        {tags && tags.length > 0 ? (
          <ul className="mt-10 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium tracking-wide text-sand-50"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </section>
  );
}
