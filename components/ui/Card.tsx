import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-sand-200/80 bg-white/80 p-6 shadow-sm shadow-ocean-900/5",
        className,
      )}
    >
      {children}
    </div>
  );
}
