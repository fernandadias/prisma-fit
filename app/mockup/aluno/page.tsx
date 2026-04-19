import Link from "next/link";
import { Flame, ClipboardList, TrendingUp, ChevronRight, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { treinoHoje } from "@/lib/mockup/data";

export default function AlunoHoje() {
  return (
    <div className="space-y-5 pt-2">
      <section>
        <p className="font-display text-xs uppercase tracking-[0.2em] text-lime-500">
          Seg · 14 abr
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight">
          Bom dia, Mari.
        </h1>
        <p className="mt-1 text-sm text-ink-400">
          Cutting · semana 6 de 12 · foco técnica + volume.
        </p>
      </section>

      <Card className="relative overflow-hidden border-lime-500/30 bg-gradient-to-br from-lime-500/10 to-ink-900">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-lime-500/20 blur-3xl"
        />
        <CardContent className="relative space-y-4 p-5">
          <div className="flex items-start justify-between">
            <div>
              <Badge className="bg-lime-500 text-ink-950">
                Treino de hoje
              </Badge>
              <h2 className="mt-2 font-display text-xl font-bold">
                {treinoHoje.nome} · {treinoHoje.foco}
              </h2>
              <p className="mt-0.5 text-xs text-ink-300">
                {treinoHoje.exercicios.length} exercícios · {treinoHoje.duracao}
              </p>
            </div>
            <Dumbbell className="size-6 text-lime-500" />
          </div>
          <Link href="/mockup/aluno/treino" className="block">
            <Button className="w-full">
              Iniciar treino
              <ChevronRight data-icon="inline-end" />
            </Button>
          </Link>
        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-2">
        <Mini label="Streak" value="12 d" accent icon={<Flame className="size-4" />} />
        <Mini label="Cutting" value="-4,4kg" icon={<TrendingUp className="size-4" />} />
        <Mini label="Check-in" value="dom" icon={<ClipboardList className="size-4" />} />
      </div>

      <section className="space-y-2">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-400">
          Pendentes
        </h3>
        <Link href="/mockup/aluno/checkin" className="block">
          <Card className="transition-colors hover:border-lime-500/30">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-warning/15 text-warning">
                <ClipboardList className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium">
                  Check-in quinzenal
                </div>
                <div className="truncate text-xs text-ink-500">
                  Peso, medidas, energia, sono · até dom 19/04
                </div>
              </div>
              <ChevronRight className="size-4 text-ink-500" />
            </CardContent>
          </Card>
        </Link>
      </section>

      <section className="space-y-2">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-400">
          Próximos treinos
        </h3>
        <div className="space-y-2">
          {[
            { dia: "Ter", nome: "Lower A", foco: "Quadríceps · posterior" },
            { dia: "Qua", nome: "Descanso", foco: "Cardio leve · 30min LISS" },
            { dia: "Qui", nome: "Upper B", foco: "Costas · bíceps" },
          ].map((t) => (
            <Card key={t.dia} size="sm">
              <CardContent className="flex items-center gap-3 px-4 py-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-ink-800 font-display text-xs font-bold uppercase text-ink-300">
                  {t.dia}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium">{t.nome}</div>
                  <div className="truncate text-xs text-ink-500">{t.foco}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

function Mini({
  label,
  value,
  icon,
  accent,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <Card size="sm">
      <CardContent className="space-y-1 p-3">
        <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-ink-500">
          {icon}
          {label}
        </div>
        <div
          className={`font-display text-base font-bold ${
            accent ? "text-lime-500" : ""
          }`}
        >
          {value}
        </div>
      </CardContent>
    </Card>
  );
}
