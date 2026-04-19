"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  Kanban,
  Package,
} from "lucide-react";

const items = [
  { href: "/mockup/crm", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/mockup/crm/alunos", label: "Alunas", icon: Users },
  { href: "/mockup/crm/ficha", label: "Ficha builder", icon: Dumbbell },
  { href: "/mockup/crm/pipeline", label: "Pipeline", icon: Kanban },
  { href: "/mockup/crm/pacotes", label: "Pacotes", icon: Package },
];

export function CrmNav() {
  const pathname = usePathname();

  return (
    <nav className="flex-1 space-y-1 p-3 text-sm">
      {items.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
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
