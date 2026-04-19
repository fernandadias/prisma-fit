import type { SVGProps } from "react";

type LogoMarkProps = SVGProps<SVGSVGElement> & {
  title?: string;
  variant?: "default" | "mono";
};

export function LogoMark({
  title = "Prisma Fit",
  variant = "default",
  ...props
}: LogoMarkProps) {
  const triangleFill =
    variant === "mono" ? "currentColor" : "var(--color-lime-500)";
  const insideStroke =
    variant === "mono" ? "var(--color-lime-500)" : "var(--color-ink-900)";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      {...props}
    >
      <title>{title}</title>
      <polygon points="32,10 56,54 8,54" fill={triangleFill} />
      <line
        x1="0"
        y1="40"
        x2="16"
        y2="40"
        stroke="currentColor"
        strokeWidth="3"
      />
      <line
        x1="16"
        y1="40"
        x2="48"
        y2="40"
        stroke={insideStroke}
        strokeWidth="3"
      />
      <line
        x1="48"
        y1="40"
        x2="64"
        y2="40"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}
