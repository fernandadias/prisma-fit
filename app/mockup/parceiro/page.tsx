import Link from "next/link";
import { ChevronRight, Users, Wallet, Calendar as CalIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { StatusBadge } from "@/components/mockup/status-badge";
import { alunos } from "@/lib/mockup/data";

const visiveisParaNutri = alunos.filter(
  (a) => a.pacote === "treino-nutri" || a.pacote === "full"
);

export default function ParceiroHome() {
  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
            Alunas vinculadas
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">
            {visiveisParaNutri.length} alunas ativas
          </h1>
          <p className="mt-1 text-sm text-ink-400">
            Você só vê alunas dos pacotes Treino+Nutri e Full.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-4">
        <KpiCard
          label="Alunas no seu split"
          value="12"
          icon={<Users className="size-4" />}
        />
        <KpiCard
          label="Repasse do mês"
          value="R$ 6.240"
          delta="+R$ 420 vs. mar"
          icon={<Wallet className="size-4" />}
          highlight
        />
        <KpiCard
          label="Consultas na semana"
          value="5"
          icon={<CalIcon className="size-4" />}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Alunas</CardTitle>
          <CardDescription>
            Acesso a anamnese, check-ins e medidas das alunas dos seus pacotes
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <ul className="divide-y divide-ink-800">
            {visiveisParaNutri.map((a) => (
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
                  <div className="hidden text-right text-xs md:block">
                    <div className="text-ink-300">
                      {a.peso.toFixed(1)}kg · cintura 68cm
                    </div>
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
          <CardTitle>Pacotes com seu split</CardTitle>
          <CardDescription>Configurado por Fernanda</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <SplitRow pacote="Treino + Nutri" preco="R$ 650" split="40%" ativos={15} />
          <SplitRow pacote="Full" preco="R$ 950" split="30%" ativos={11} />
        </CardContent>
      </Card>
    </div>
  );
}

function KpiCard({
  label,
  value,
  delta,
  icon,
  highlight,
}: {
  label: string;
  value: string;
  delta?: string;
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
        {delta && <div className="text-xs text-ink-500">{delta}</div>}
      </CardContent>
    </Card>
  );
}

function SplitRow({
  pacote,
  preco,
  split,
  ativos,
}: {
  pacote: string;
  preco: string;
  split: string;
  ativos: number;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-ink-800 bg-ink-900 px-4 py-3">
      <div>
        <div className="text-sm font-medium">{pacote}</div>
        <div className="text-xs text-ink-500">
          {ativos} alunas · {preco}/mês
        </div>
      </div>
      <Badge className="bg-lime-500/10 text-lime-500">Split {split}</Badge>
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}
