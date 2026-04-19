import Link from "next/link";
import { ArrowUpRight, ChevronLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  personas,
  statusLabels,
  type CasoStatus,
} from "@/lib/mockup/casos-de-uso";

export const metadata = {
  title: "Casos de uso · Prisma Fit",
};

export default function CasosDeUsoPage() {
  const total = personas.flatMap((p) => p.casos);
  const feito = total.filter((c) => c.status === "implementado").length;
  const parcial = total.filter((c) => c.status === "parcial").length;
  const emBreve = total.filter((c) => c.status === "em-breve").length;

  return (
    <div className="min-h-screen bg-ink-950">
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-ink-400 hover:text-ink-50"
        >
          <ChevronLeft className="size-4" />
          Voltar para o site
        </Link>

        <header className="mt-6 space-y-3">
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
            Rastro do produto
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Casos de uso cobertos
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink-300">
            O que a plataforma já entrega, o que está parcial e o que ainda está
            por vir. Esta página é atualizada a cada iteração — use o status pra
            saber o que avaliar.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <StatusCount status="implementado" count={feito} />
            <StatusCount status="parcial" count={parcial} />
            <StatusCount status="em-breve" count={emBreve} />
          </div>
        </header>

        <div className="mt-10 space-y-8">
          {personas.map((persona) => (
            <section key={persona.id} className="space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight">
                  {persona.titulo}
                </h2>
                <p className="mt-1 text-sm text-ink-400">{persona.descricao}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {persona.casos.map((caso) => {
                  const clickable = caso.rota !== "#";
                  const content = (
                    <Card
                      size="sm"
                      className={
                        clickable
                          ? "h-full transition-colors hover:border-lime-500/40 hover:bg-ink-800/50"
                          : "h-full opacity-70"
                      }
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-500">
                              {caso.codigo}
                            </div>
                            <CardTitle className="mt-1 text-base">
                              {caso.titulo}
                            </CardTitle>
                          </div>
                          <StatusBadge status={caso.status} />
                        </div>
                        <CardDescription className="mt-2">
                          {caso.resumo}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex items-center justify-between pt-0 text-xs text-ink-500">
                        <code className="truncate text-ink-400">
                          {caso.rota}
                        </code>
                        {clickable && (
                          <ArrowUpRight className="size-4 text-ink-500" />
                        )}
                      </CardContent>
                    </Card>
                  );
                  if (!clickable) {
                    return <div key={caso.codigo}>{content}</div>;
                  }
                  return (
                    <Link
                      key={caso.codigo}
                      href={caso.rota}
                      className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500/40"
                    >
                      {content}
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-12 border-t border-ink-800 pt-6 text-xs text-ink-500">
          Última atualização pós-iteração 1 — reescrita da landing + lacunas do
          CRM + instalação desta página de rastro.
        </footer>
      </div>
    </div>
  );
}

const statusStyles: Record<CasoStatus, string> = {
  implementado: "bg-success/15 text-success ring-1 ring-success/30",
  parcial: "bg-warning/15 text-warning ring-1 ring-warning/30",
  "em-breve": "bg-ink-800 text-ink-400 ring-1 ring-ink-700",
};

function StatusBadge({ status }: { status: CasoStatus }) {
  return <Badge className={statusStyles[status]}>{statusLabels[status]}</Badge>;
}

function StatusCount({
  status,
  count,
}: {
  status: CasoStatus;
  count: number;
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-ink-800 bg-ink-900 px-3 py-1.5 text-xs">
      <span
        className={
          status === "implementado"
            ? "size-2 rounded-full bg-success"
            : status === "parcial"
              ? "size-2 rounded-full bg-warning"
              : "size-2 rounded-full bg-ink-600"
        }
      />
      <span className="text-ink-300">{statusLabels[status]}</span>
      <span className="font-mono font-semibold text-ink-100">{count}</span>
    </div>
  );
}
