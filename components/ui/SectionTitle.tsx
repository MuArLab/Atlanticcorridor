import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2" | "h3";
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  as: Tag = "h2",
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-lagoon-500">
          {eyebrow}
        </p>
      ) : null}
      <Tag className="font-serif text-3xl leading-tight text-ocean-900 sm:text-4xl">
        {title}
      </Tag>
      {description ? (
        <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
          {description}
        </div>
      ) : null}
    </div>
  );
}
