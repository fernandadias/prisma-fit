import type { HTMLAttributes } from "react";
import { LogoMark } from "./logo-mark";

type LogoProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "mono";
};

export function Logo({
  className = "",
  variant = "default",
  ...props
}: LogoProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 ${className}`}
      {...props}
    >
      <LogoMark className="h-8 w-8" variant={variant} />
      <span className="font-display text-2xl font-bold uppercase tracking-[0.08em]">
        Prisma Fit
      </span>
    </div>
  );
}
