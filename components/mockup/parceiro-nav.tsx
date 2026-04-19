"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, Calendar, Wallet } from "lucide-react";

const items = [
  { href: "/mockup/parceiro", label: "Alunas", icon: Users, exact: true },
  { href: "/mockup/parceiro/agenda", label: "Agenda", icon: Calendar },
  { href: "#", label: "Repasses", icon: Wallet },
];

export function ParceiroNav() {
  const pathname = usePathname();

  return (
    <nav className="flex-1 space-y-1 p-3 text-sm">
      {items.map((item) => {
        const active =
          item.href !== "#" &&
          (item.exact
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`));
        return (
          <Link
            key={item.label}
            href={item.href}
            className={
              active
                ? "flex items-center gap-3 rounded-lg bg-lime-500/10 px-3 py-2 text-lime-500 ring-1 ring-lime-500/20"
                : "flex items-center gap-3 rounded-lg px-3 py-2 text-ink-300 transition-colors hover:bg-ink-700 hover:text-ink-50"
            }
          >
            <item.icon className="size-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
