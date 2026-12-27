import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { LocaleLink as Link } from "@/components/ui/LocaleLink";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp";

const variants: Record<Variant, string> = {
  primary:
    "bg-ocean-900 text-sand-50 hover:bg-ocean-700 focus-visible:ring-lagoon-500",
  secondary:
    "bg-dune-500 text-ocean-900 hover:bg-sand-200 focus-visible:ring-dune-500",
  ghost:
    "bg-transparent text-ocean-900 border border-ocean-900/20 hover:bg-sand-200/60",
  whatsapp:
    "bg-[#25D366] text-white hover:bg-[#1ebe57] focus-visible:ring-[#25D366]",
};

type CommonProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
};

type ButtonAsButton = CommonProps &
  ComponentPropsWithoutRef<"button"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { children, className, variant = "primary" } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-50 disabled:opacity-60",
    variants[variant],
    className,
  );

  if ("href" in props && props.href) {
    const isExternal =
      props.external ||
      props.href.startsWith("http") ||
      props.href.startsWith("mailto:") ||
      props.href.startsWith("tel:");

    if (isExternal) {
      return (
        <a
          href={props.href}
          className={classes}
          target={props.href.startsWith("http") ? "_blank" : undefined}
          rel={
            props.href.startsWith("http") ? "noopener noreferrer" : undefined
          }
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;

  const { type = "button", ...rest } = buttonProps;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
