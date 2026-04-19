import type { SVGProps } from "react";

type LogoMarkProps = SVGProps<SVGSVGElement> & {
  title?: string;
};

export function LogoMark({
  title = "Prisma Fit",
  ...props
}: LogoMarkProps) {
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
      <polygon points="32,10 56,54 8,54" fill="var(--color-lime-500)" />
      <line
        x1="0"
        y1="40"
        x2="64"
        y2="40"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}
