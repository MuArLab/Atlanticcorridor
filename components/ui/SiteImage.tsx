import Image from "next/image";
import { cn } from "@/lib/utils";

type SiteImageProps = {
  src?: string | null;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
};

/**
 * Image wrapper with ocean/dune gradient fallback when no src is provided.
 * Swap in real photos by passing `src` — no other changes needed.
 */
export function SiteImage({
  src,
  alt,
  width = 1600,
  height = 900,
  className,
  priority,
  sizes,
  fill,
}: SiteImageProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "relative overflow-hidden rounded-2xl bg-gradient-to-br from-ocean-900 via-ocean-700 to-lagoon-500",
          !fill && "aspect-[16/9] w-full",
          fill && "absolute inset-0",
          className,
        )}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 80%, rgba(201,139,60,0.45), transparent 45%), radial-gradient(circle at 80% 20%, rgba(250,246,239,0.25), transparent 40%)",
          }}
        />
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes}
      className={cn("h-auto w-full rounded-2xl object-cover", className)}
    />
  );
}
