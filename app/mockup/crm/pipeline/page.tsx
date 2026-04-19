import { Plus, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { leads, type Lead } from "@/lib/mockup/data";

type ColunaDef = {
  id: Lead["status"];
  label: string;
  descricao: string;
  accent: string;
};

const colunas: ColunaDef[] = [
  {
    id: "novo",
    label: "Novo",
    descricao: "Responder em 24h",
    accent: "text-lime-500",
  },
  {
    id: "qualificacao",
    label: "Qualificação",
    descricao: "Anamnese + conversa inicial",
    accent: "text-ink-300",
  },
  {
    id: "proposta",
    label: "Proposta",
    descricao: "Contrato + cobrança Asaas",
    accent: "text-warning",
  },
  {
    id: "fechado",
    label: "Fechado",
    descricao: "Onboarding iniciado",
    accent: "text-success",
  },
];

export default function PipelinePage() {
  const byStatus = (s: Lead["status"]) => leads.filter((l) => l.status === s);
  const valorTotal = (s: Lead["status"]) =>
    byStatus(s).reduce((acc, l) => acc + l.valor, 0);

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
            Pipeline
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">
            {leads.length} leads ativos
          </h1>
          <p className="mt-1 text-sm text-ink-400">
            Abril/2026 · {formatMoney(leads.reduce((a, l) => a + l.valor, 0))} em
            potencial
          </p>
        </div>
        <Button>
          <Plus data-icon="inline-start" />
          Novo lead
        </Button>
      </header>

      <div className="grid grid-cols-4 gap-4">
        {colunas.map((c) => {
          const items = byStatus(c.id);
          return (
            <div key={c.id} className="flex min-h-[60vh] flex-col">
              <div className="mb-3 rounded-lg border border-ink-800 bg-ink-800 px-3 py-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`font-display text-sm font-semibold ${c.accent}`}>
                      {c.label}
                    </span>
                    <Badge className="bg-ink-900 text-ink-400 ring-1 ring-ink-700">
                      {items.length}
                    </Badge>
                  </div>
                  <span className="text-xs text-ink-500">
                    {formatMoney(valorTotal(c.id))}
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] text-ink-500">
                  {c.descricao}
                </div>
              </div>
              <div className="flex-1 space-y-3">
                {items.map((l) => (
                  <LeadCard key={l.id} lead={l} />
                ))}
                <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-ink-800 py-3 text-xs text-ink-500 transition-colors hover:border-ink-700 hover:text-ink-300">
                  <Plus className="size-3" />
                  Adicionar
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LeadCard({ lead }: { lead: Lead }) {
  return (
    <Card size="sm" className="cursor-grab">
      <CardHeader className="p-3 pb-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="truncate text-sm font-medium">{lead.nome}</div>
            <div className="text-[11px] text-ink-500">
              {lead.origem} · há {lead.dias}d
            </div>
          </div>
          <MoreHorizontal className="size-4 shrink-0 text-ink-600" />
        </div>
      </CardHeader>
      <CardContent className="space-y-2 p-3 pt-2">
        <p className="line-clamp-2 text-xs text-ink-400">{lead.nota}</p>
        <div className="flex items-center justify-between">
          <Badge className="bg-lime-500/10 text-lime-500">
            {formatMoney(lead.valor)}
          </Badge>
          <span className="text-[11px] text-ink-500">
            {tagPacote(lead.valor)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

function tagPacote(v: number) {
  if (v >= 950) return "Full";
  if (v >= 750) return "Treino + Psi";
  if (v >= 650) return "Treino + Nutri";
  return "Treino";
}

function formatMoney(v: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(v);
}
