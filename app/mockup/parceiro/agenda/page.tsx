import { Plus, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { agendaParceiro } from "@/lib/mockup/data";

const diasUnicos = Array.from(
  new Set(agendaParceiro.map((a) => a.dia))
);

export default function AgendaPage() {
  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
            Agenda · semana
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">
            14–20 de abril
          </h1>
          <p className="mt-1 text-sm text-ink-400">
            {agendaParceiro.length} consultas agendadas · consultório + online
          </p>
        </div>
        <Button>
          <Plus data-icon="inline-start" />
          Nova consulta
        </Button>
      </header>

      <div className="space-y-4">
        {diasUnicos.map((dia) => {
          const items = agendaParceiro.filter((a) => a.dia === dia);
          return (
            <section key={dia} className="space-y-2">
              <div className="flex items-center gap-3">
                <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-300">
                  {dia}
                </h2>
                <Badge className="bg-ink-800 text-ink-400 ring-1 ring-ink-700">
                  {items.length}{" "}
                  {items.length === 1 ? "consulta" : "consultas"}
                </Badge>
                <div className="h-px flex-1 bg-ink-800" />
              </div>
              <div className="space-y-2">
                {items.map((a) => (
                  <Card key={`${a.dia}-${a.hora}`} size="sm">
                    <CardContent className="flex items-center gap-4 p-4">
                      <div className="flex w-16 shrink-0 flex-col items-center rounded-lg bg-ink-800 p-2">
                        <Clock className="size-3 text-lime-500" />
                        <span className="mt-1 font-mono text-sm font-semibold">
                          {a.hora}
                        </span>
                        <span className="text-[10px] text-ink-500">50min</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium">
                          {a.aluna}
                        </div>
                        <div className="text-xs text-ink-400">{a.tipo}</div>
                        <div className="mt-1 flex items-center gap-1 text-[11px] text-ink-500">
                          <MapPin className="size-3" />
                          {a.tipo.includes("Peaking")
                            ? "Consultório · R. Itacolomi 500"
                            : "Online · Google Meet"}
                        </div>
                      </div>
                      <Badge className="bg-success/15 text-success ring-1 ring-success/30">
                        Confirmada
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
