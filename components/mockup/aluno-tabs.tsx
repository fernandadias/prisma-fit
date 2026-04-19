"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Dumbbell,
  ClipboardList,
  TrendingUp,
  User,
} from "lucide-react";

const tabs = [
  { href: "/mockup/aluno", label: "Hoje", icon: Home, exact: true },
  { href: "/mockup/aluno/treino", label: "Treino", icon: Dumbbell },
  { href: "/mockup/aluno/checkin", label: "Check-in", icon: ClipboardList },
  { href: "/mockup/aluno/evolucao", label: "Evolução", icon: TrendingUp },
  { href: "/mockup/aluno/anamnese", label: "Perfil", icon: User },
];

export function AlunoTabs() {
  const pathname = usePathname();

  return (
    <ul className="flex justify-around px-2 py-2">
      {tabs.map((t) => {
        const active = t.exact
          ? pathname === t.href
          : pathname === t.href || pathname.startsWith(`${t.href}/`);
        return (
          <li key={t.href}>
            <Link
              href={t.href}
              className={
                active
                  ? "flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-[10px] font-medium text-lime-500"
                  : "flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-[10px] text-ink-500 transition-colors hover:text-ink-200"
              }
            >
              <t.icon className="size-5" />
              {t.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
