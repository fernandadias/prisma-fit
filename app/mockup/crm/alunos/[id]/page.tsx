import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronLeft,
  MessageCircle,
  Pencil,
  MoreVertical,
  TrendingUp,
  TrendingDown,
  Ruler,
  Weight,
  CircleDot,
  Flag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  alunos,
  evolucaoPeso,
  evolucaoSupino,
  fotosProgresso,
} from "@/lib/mockup/data";
import { StatusBadge } from "@/components/mockup/status-badge";
import { SparkChart } from "@/components/mockup/spark-chart";
import { CheckinList } from "@/components/mockup/checkin-list";
import { PhotoComparison } from "@/components/mockup/photo-comparison";

export default async function AlunoProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const aluna = alunos.find((a) => a.id === id);
  if (!aluna) notFound();

  const deltaPeso = aluna.peso - aluna.pesoInicial;
  const fase = parseFase(aluna.fase);

  return (
    <div className="space-y-6">
      <Link
        href="/mockup/crm/alunos"
        className="inline-flex items-center gap-1 text-sm text-ink-400 hover:text-ink-50"
      >
        <ChevronLeft className="size-4" />
        Voltar para alunas
      </Link>

      <Card className="p-0">
        <CardContent className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center">
          <Avatar className="size-20 shrink-0">
            <AvatarImage
              src={`https://i.pravatar.cc/160?img=${aluna.avatarSeed}`}
              alt={aluna.nome}
            />
            <AvatarFallback>{initials(aluna.nome)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3">
              <h1 className="font-display text-3xl font-bold tracking-tight">
                {aluna.nome}
              </h1>
              <StatusBadge status={aluna.status} />
            </div>
            <p className="mt-1 text-sm text-ink-400">
              {aluna.objetivo} · {aluna.fase}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge variant="outline">{aluna.pacoteLabel}</Badge>
              <Badge variant="outline">Desde {aluna.inicio}</Badge>
              <Badge variant="outline">
                Próximo check-in: {aluna.proximoCheckin}
              </Badge>
            </div>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button variant="outline" size="sm">
              <MessageCircle data-icon="inline-start" />
              Mensagem
            </Button>
            <Button variant="outline" size="sm">
              <Pencil data-icon="inline-start" />
              Editar
            </Button>
            <Button variant="ghost" size="icon" aria-label="Mais ações">
              <MoreVertical />
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <MetricCard
          icon={<Weight className="size-4" />}
          label="Peso"
          value={`${aluna.peso.toFixed(1)}kg`}
          delta={formatDelta(deltaPeso)}
          deltaDir={deltaPeso === 0 ? "flat" : deltaPeso < 0 ? "down" : "up"}
          subtitle="vs. início"
        />
        <MetricCard
          icon={<Ruler className="size-4" />}
          label="Cintura"
          value="68cm"
          delta="−4cm"
          deltaDir="down"
          subtitle="vs. início"
        />
        <FaseCard nome={fase.nome} detalhe={fase.detalhe} progresso={fase.progresso} />
        <MetricCard
          icon={<CircleDot className="size-4" />}
          label="Adesão"
          value="96%"
          delta="14 de 15 treinos"
          deltaDir="up"
          subtitle="últimas 2 sem"
        />
      </div>

      <Tabs defaultValue="treinos">
        <TabsList>
          <TabsTrigger value="treinos">Treinos</TabsTrigger>
          <TabsTrigger value="anamnese">Anamnese</TabsTrigger>
          <TabsTrigger value="checkins">Check-ins</TabsTrigger>
          <TabsTrigger value="evolucao">Evolução</TabsTrigger>
          <TabsTrigger value="financeiro">Financeiro</TabsTrigger>
        </TabsList>

        <TabsContent value="treinos" className="mt-6 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Ficha ativa</CardTitle>
                  <CardDescription>{aluna.fichaAtiva}</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Pencil data-icon="inline-start" />
                  Editar
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { dia: "Seg", nome: "Upper A", last: "ontem · RPE 8" },
                  { dia: "Ter", nome: "Lower A", last: "hoje" },
                  { dia: "Qui", nome: "Upper B", last: "há 4 dias" },
                  { dia: "Sex", nome: "Lower B", last: "há 5 dias" },
                ].map((t) => (
                  <div
                    key={t.dia}
                    className="rounded-lg border border-ink-800 p-3"
                  >
                    <div className="text-xs uppercase tracking-wider text-ink-500">
                      {t.dia}
                    </div>
                    <div className="mt-1 font-display font-semibold">
                      {t.nome}
                    </div>
                    <div className="mt-2 text-xs text-ink-400">{t.last}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="anamnese" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Anamnese inicial</CardTitle>
              <CardDescription>Respondida em {aluna.inicio}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <AnamneseRow
                q="Histórico de lesões"
                a="Lombar baixa · 2023 · liberada por ortopedista"
              />
              <AnamneseRow
                q="Cirurgias prévias"
                a="Nenhuma"
              />
              <AnamneseRow
                q="Medicações contínuas"
                a="Anticoncepcional · vitamina D"
              />
              <AnamneseRow
                q="Experiência com musculação"
                a="4 anos · autodidata → 1 ano com personal"
              />
              <AnamneseRow
                q="Disponibilidade semanal"
                a="5x/sem · 60–75min · preferência noite"
              />
              <AnamneseRow
                q="Objetivo principal"
                a={aluna.objetivo}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="checkins" className="mt-6">
          <CheckinList />
        </TabsContent>

        <TabsContent value="evolucao" className="mt-6 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Peso</CardTitle>
                <CardDescription>Últimas 9 semanas</CardDescription>
              </CardHeader>
              <CardContent>
                <SparkChart
                  data={evolucaoPeso.map((p) => p.peso)}
                  labels={evolucaoPeso.map((p) => p.semana)}
                  suffix="kg"
                />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Supino reto · carga</CardTitle>
                <CardDescription>Top set</CardDescription>
              </CardHeader>
              <CardContent>
                <SparkChart
                  data={evolucaoSupino.map((p) => p.carga)}
                  labels={evolucaoSupino.map((p) => p.semana)}
                  suffix="kg"
                />
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Comparativo visual</CardTitle>
              <CardDescription>
                Frontal · lateral · costas — antes vs. hoje
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PhotoComparison snapshots={fotosProgresso} defaultFromId="inicio" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financeiro" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Mensalidades</CardTitle>
              <CardDescription>
                {aluna.pacoteLabel} · cobrança via Asaas
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <table className="w-full text-sm">
                <thead className="bg-ink-800 text-xs uppercase tracking-wider text-ink-500">
                  <tr>
                    <th className="px-5 py-3 text-left font-medium">Competência</th>
                    <th className="px-5 py-3 text-left font-medium">Valor</th>
                    <th className="px-5 py-3 text-left font-medium">Split</th>
                    <th className="px-5 py-3 text-left font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-800">
                  {[
                    { mes: "abr/2026", valor: "R$ 950", split: "F 475 · D 285 · A 190", status: "em-aberto" },
                    { mes: "mar/2026", valor: "R$ 950", split: "F 475 · D 285 · A 190", status: "pago" },
                    { mes: "fev/2026", valor: "R$ 950", split: "F 475 · D 285 · A 190", status: "pago" },
                    { mes: "jan/2026", valor: "R$ 950", split: "F 475 · D 285 · A 190", status: "pago" },
                  ].map((m) => (
                    <tr key={m.mes}>
                      <td className="px-5 py-3">{m.mes}</td>
                      <td className="px-5 py-3 font-medium">{m.valor}</td>
                      <td className="px-5 py-3 text-ink-400">{m.split}</td>
                      <td className="px-5 py-3">
                        <Badge
                          className={
                            m.status === "pago"
                              ? "bg-success/15 text-success ring-1 ring-success/30"
                              : "bg-warning/15 text-warning ring-1 ring-warning/30"
                          }
                        >
                          {m.status === "pago" ? "Pago" : "Em aberto"}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
  delta,
  deltaDir,
  subtitle,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  delta: string;
  deltaDir: "up" | "down" | "flat";
  subtitle: string;
}) {
  const color =
    deltaDir === "up"
      ? "text-success"
      : deltaDir === "down"
      ? "text-success"
      : "text-ink-400";
  const Arrow = deltaDir === "up" ? TrendingUp : TrendingDown;

  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-2 p-4">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-ink-500">
          {icon}
          {label}
        </div>
        <div className="font-display text-2xl font-bold">{value}</div>
        <div className={`flex items-center gap-1 text-xs ${color}`}>
          {deltaDir !== "flat" && <Arrow className="size-3" />}
          <span>{delta}</span>
          <span className="text-ink-500">· {subtitle}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function FaseCard({
  nome,
  detalhe,
  progresso,
}: {
  nome: string;
  detalhe: string;
  progresso: number | null;
}) {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-2 p-4">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-ink-500">
          <Flag className="size-4" />
          Fase
        </div>
        <div className="font-display text-2xl font-bold">{nome}</div>
        {progresso !== null ? (
          <div className="space-y-1.5">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-800">
              <div
                className="h-full rounded-full bg-lime-500 transition-all"
                style={{ width: `${progresso}%` }}
              />
            </div>
            <div className="text-xs text-ink-400">{detalhe}</div>
          </div>
        ) : (
          <div className="text-xs text-ink-400">{detalhe}</div>
        )}
      </CardContent>
    </Card>
  );
}

function parseFase(fase: string): {
  nome: string;
  detalhe: string;
  progresso: number | null;
} {
  const partes = fase.split(" · ");
  const nome = partes[0] ?? fase;
  const resto = partes.slice(1).join(" · ");
  const match = resto.match(/semana\s+(\d+)\s+de\s+(\d+)/i);
  if (match) {
    const atual = Number(match[1]);
    const total = Number(match[2]);
    return {
      nome,
      detalhe: `semana ${atual} de ${total}`,
      progresso: Math.round((atual / total) * 100),
    };
  }
  return { nome, detalhe: resto || "em andamento", progresso: null };
}

function AnamneseRow({ q, a }: { q: string; a: string }) {
  return (
    <div className="border-l-2 border-ink-700 pl-4">
      <div className="text-xs uppercase tracking-wider text-ink-500">{q}</div>
      <div className="mt-1 text-sm">{a}</div>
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

function formatDelta(kg: number) {
  const abs = Math.abs(kg).toFixed(1);
  if (kg === 0) return "±0kg";
  return kg > 0 ? `+${abs}kg` : `−${abs}kg`;
}
