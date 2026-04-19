import Link from "next/link";
import {
  TrendingUp,
  Users,
  DollarSign,
  ClipboardCheck,
  Flame,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { alunos, dashboardStats, leads } from "@/lib/mockup/data";
import { StatusBadge } from "@/components/mockup/status-badge";

export default function CrmDashboard() {
  const proximosCheckins = [...alunos]
    .sort(sortByCheckinPriority)
    .slice(0, 4);
  const leadsNovos = leads.filter((l) => l.status === "novo").slice(0, 3);

  return (
    <div className="space-y-8">
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
            Dashboard
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">
            Bom dia, Fernanda.
          </h1>
          <p className="mt-1 text-sm text-ink-400">
            Abril/2026 · Você tem {dashboardStats.checkinsEstaSemana} check-ins
            pendentes esta semana.
          </p>
        </div>
        <Button>
          + Novo aluno
        </Button>
      </header>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
        <KpiCard
          label="Alunas ativas"
          value={String(dashboardStats.alunosAtivos)}
          delta="+4 este mês"
          icon={<Users className="size-4" />}
        />
        <KpiCard
          label="MRR"
          value={formatMoney(dashboardStats.mrr)}
          delta="+12% vs. mar"
          icon={<DollarSign className="size-4" />}
          highlight
        />
        <KpiCard
          label="Check-ins semana"
          value={String(dashboardStats.checkinsEstaSemana)}
          delta="9 recebidos"
          icon={<ClipboardCheck className="size-4" />}
        />
        <KpiCard
          label="Leads novos"
          value={String(dashboardStats.leadsNovos)}
          delta="2 qualificados"
          icon={<Flame className="size-4" />}
        />
        <KpiCard
          label="Retenção 90d"
          value={`${dashboardStats.retencao90d}%`}
          delta="+3pp"
          icon={<TrendingUp className="size-4" />}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Próximos check-ins</CardTitle>
                <CardDescription>
                  Aluna · fase · status · data
                </CardDescription>
              </div>
              <Link
                href="/mockup/crm/alunos"
                className="flex items-center gap-1 text-xs text-lime-500 hover:text-lime-400"
              >
                Ver todas <ChevronRight className="size-3" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="divide-y divide-ink-800">
              {proximosCheckins.map((a) => (
                <li key={a.id}>
                  <Link
                    href={`/mockup/crm/alunos/${a.id}`}
                    className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-ink-800"
                  >
                    <Avatar className="size-10">
                      <AvatarImage
                        src={`https://i.pravatar.cc/80?img=${a.avatarSeed}`}
                        alt={a.nome}
                      />
                      <AvatarFallback>{initials(a.nome)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="truncate font-medium">{a.nome}</span>
                        <span className="truncate text-xs text-ink-500">
                          {a.objetivo}
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs text-ink-400">
                        {a.fase} · {a.pacoteLabel}
                      </div>
                    </div>
                    <div className="hidden text-right text-xs sm:block">
                      <div className="text-ink-300">{a.proximoCheckin}</div>
                      <StatusBadge status={a.status} />
                    </div>
                    <ChevronRight className="size-4 text-ink-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Leads novos</CardTitle>
                <CardDescription>Responder em 24h</CardDescription>
              </div>
              <Link
                href="/mockup/crm/pipeline"
                className="flex items-center gap-1 text-xs text-lime-500 hover:text-lime-400"
              >
                Pipeline <ChevronRight className="size-3" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {leadsNovos.map((l) => (
              <div
                key={l.id}
                className="flex items-start gap-3 rounded-lg border border-ink-800 p-3"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-lime-500/10 font-display text-xs font-bold text-lime-500">
                  {initials(l.nome)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{l.nome}</div>
                  <div className="text-xs text-ink-500">
                    {l.origem} · há {l.dias}d
                  </div>
                  <p className="mt-1 text-xs text-ink-400">{l.nota}</p>
                </div>
                <Badge className="bg-lime-500/10 text-lime-500">
                  {formatMoney(l.valor)}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Atividade recente</CardTitle>
          <CardDescription>Últimos eventos do app das alunas</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <ul className="divide-y divide-ink-800 text-sm">
            {activityFeed.map((e, i) => (
              <li key={i} className="flex items-center gap-4 px-6 py-3">
                <div className="text-xs text-ink-500 w-16 shrink-0">{e.time}</div>
                <span className="flex-1">
                  <span className="font-medium">{e.aluna}</span>{" "}
                  <span className="text-ink-400">{e.action}</span>
                </span>
                {e.accent && (
                  <ArrowUpRight className="size-4 text-lime-500" />
                )}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

const activityFeed: {
  time: string;
  aluna: string;
  action: string;
  accent?: boolean;
}[] = [
  {
    time: "há 10min",
    aluna: "Mariana",
    action: "concluiu treino Upper A · RPE 8 médio · supino 60kg × 8 (+2,5kg)",
    accent: true,
  },
  {
    time: "há 42min",
    aluna: "Luana",
    action: "enviou fotos de check-in quinzenal",
  },
  {
    time: "há 1h",
    aluna: "Priscila",
    action: "preencheu 8 de 12 perguntas da anamnese",
  },
  {
    time: "há 2h",
    aluna: "Camila",
    action: "não registrou treino ontem (peaking)",
  },
  {
    time: "há 3h",
    aluna: "Sofia",
    action: "aceitou contrato · plano Treino",
    accent: true,
  },
];

function KpiCard({
  label,
  value,
  delta,
  icon,
  highlight,
}: {
  label: string;
  value: string;
  delta: string;
  icon: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-2 p-4">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-ink-500">
          {icon}
          {label}
        </div>
        <div
          className={`font-display text-3xl font-bold ${
            highlight ? "text-lime-500" : ""
          }`}
        >
          {value}
        </div>
        <div className="text-xs text-ink-500">{delta}</div>
      </CardContent>
    </Card>
  );
}

function formatMoney(v: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(v);
}

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function sortByCheckinPriority(a: (typeof alunos)[number], b: (typeof alunos)[number]) {
  const order = { atrasado: 0, pendente: 1, "em-dia": 2 } as const;
  return order[a.status] - order[b.status];
}
