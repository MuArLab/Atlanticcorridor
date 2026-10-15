import { cn } from "@/lib/utils";

type WaveDividerProps = {
  className?: string;
  flip?: boolean;
};

export function WaveDivider({ className, flip }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("w-full overflow-hidden text-sand-50", className)}
    >
      <svg
        viewBox="0 0 1440 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("block h-10 w-full sm:h-14", flip && "rotate-180")}
        preserveAspectRatio="none"
      >
        <path
          d="M0 32C240 64 480 0 720 24C960 48 1200 64 1440 24V64H0V32Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
