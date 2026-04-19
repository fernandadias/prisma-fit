import type { HTMLAttributes } from "react";
import { LogoMark } from "./logo-mark";

type LogoProps = HTMLAttributes<HTMLDivElement>;

export function Logo({ className = "", ...props }: LogoProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 ${className}`}
      {...props}
    >
      <LogoMark className="h-8 w-8" />
      <span className="font-display text-2xl font-bold uppercase tracking-[0.08em]">
        Prisma Fit
      </span>
    </div>
  );
}
