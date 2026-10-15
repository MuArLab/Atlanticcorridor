import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  href?: string;
};

/** Text wordmark placeholder — replace this file when a real logo asset is ready. */
export function Logo({ className, href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-ocean-900",
        className,
      )}
      aria-label={site.name}
    >
      <span aria-hidden="true" className="text-lagoon-500">
        <svg
          width="28"
          height="16"
          viewBox="0 0 28 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 10C5 4 9 14 14 8C19 2 23 12 27 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="font-serif text-[0.95rem] font-semibold tracking-[0.14em] uppercase sm:text-base">
        {site.name}
      </span>
    </Link>
  );
}
