import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type LogoVariant = "primary" | "white" | "black" | "mark";

const logoSrc: Record<LogoVariant, string> = {
  primary: "/images/logos/logo-primary.png",
  white: "/images/logos/logo-white.png",
  black: "/images/logos/logo-black.png",
  mark: "/images/logos/logo-mark.png",
};

type LogoProps = {
  className?: string;
  href?: string;
  /** primary = color (light bg), white = for dark bg, black = monochrome dark, mark = AC icon */
  variant?: LogoVariant;
  priority?: boolean;
};

export function Logo({
  className,
  href = "/",
  variant = "primary",
  priority = false,
}: LogoProps) {
  const isMark = variant === "mark";

  return (
    <Link
      href={href}
      className={cn("inline-flex items-center", className)}
      aria-label={site.name}
    >
      <Image
        src={logoSrc[variant]}
        alt={site.name}
        width={isMark ? 40 : 200}
        height={isMark ? 40 : 40}
        className={cn(
          "h-9 w-auto object-contain sm:h-10",
          isMark && "h-9 w-9 sm:h-10 sm:w-10",
        )}
        priority={priority}
      />
    </Link>
  );
}
