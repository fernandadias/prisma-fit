import { CheckCircle2, Circle, MessageCircle, Info, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { treinoHoje } from "@/lib/mockup/data";

export default function TreinoPage() {
  return (
    <div className="space-y-4 pt-2">
      <section>
        <p className="font-display text-xs uppercase tracking-[0.2em] text-lime-500">
          Em execução
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight">
          {treinoHoje.nome}
        </h1>
        <p className="mt-0.5 text-sm text-ink-400">
          {treinoHoje.foco} · {treinoHoje.duracao}
        </p>
      </section>

      <Card className="border-lime-500/30 bg-lime-500/5">
        <CardContent className="flex items-center gap-3 p-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-lime-500 text-ink-950">
            <Play className="size-4 fill-ink-950" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium">Cronômetro · 18:42</div>
            <div className="text-xs text-ink-400">2 de 6 exercícios</div>
          </div>
          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-ink-800">
            <div className="h-full w-1/3 bg-lime-500" />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {treinoHoje.exercicios.map((ex, idx) => {
          const done = idx < 2;
          const current = idx === 2;
          return (
            <Card
              key={ex.nome}
              className={
                current
                  ? "border-lime-500/40"
                  : done
                    ? "opacity-60"
                    : ""
              }
            >
              <CardContent className="space-y-3 p-4">
                <div className="flex items-start gap-3">
                  <div className="shrink-0 pt-0.5">
                    {done ? (
                      <CheckCircle2 className="size-5 text-lime-500" />
                    ) : (
                      <Circle className="size-5 text-ink-600" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-base font-semibold">
                        {ex.nome}
                      </h3>
                      <Badge className="bg-ink-800 text-ink-300 ring-1 ring-ink-700">
                        {ex.series}×{ex.reps}
                      </Badge>
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-ink-500">
                      <span>RPE {ex.rpe}</span>
                      {ex.obs && (
                        <>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Info className="size-3" />
                            nota da treinadora
                          </span>
                        </>
                      )}
                    </div>
                    {ex.obs && (
                      <p className="mt-1 rounded-md bg-ink-800 px-2 py-1.5 text-xs text-ink-300">
                        {ex.obs}
                      </p>
                    )}
                  </div>
                </div>

                {current && (
                  <div className="space-y-2 rounded-lg border border-ink-800 bg-ink-900 p-3">
                    <div className="grid grid-cols-4 gap-2 text-center text-[10px] uppercase tracking-wider text-ink-500">
                      <div>Série</div>
                      <div>Carga</div>
                      <div>Reps</div>
                      <div>RPE</div>
                    </div>
                    {[1, 2, 3, 4].map((serie) => {
                      const setDone = serie <= 2;
                      return (
                        <div
                          key={serie}
                          className={`grid grid-cols-4 items-center gap-2 rounded-md px-1 py-1 text-center text-sm ${
                            setDone ? "bg-lime-500/5" : ""
                          }`}
                        >
                          <div className="font-mono text-xs text-ink-400">
                            {serie}
                          </div>
                          <div className={`font-mono ${setDone ? "text-lime-500" : "text-ink-600"}`}>
                            {setDone ? "60kg" : "—"}
                          </div>
                          <div className={`font-mono ${setDone ? "text-lime-500" : "text-ink-600"}`}>
                            {setDone ? "8" : "—"}
                          </div>
                          <div className={`font-mono ${setDone ? "text-lime-500" : "text-ink-600"}`}>
                            {setDone ? "8" : "—"}
                          </div>
                        </div>
                      );
                    })}
                    <Button size="sm" className="mt-1 w-full">
                      Registrar série 3
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card size="sm" className="bg-ink-800">
        <CardContent className="flex items-center gap-3 p-3">
          <MessageCircle className="size-4 text-lime-500" />
          <input
            placeholder="Mandar recado para Fernanda…"
            className="flex-1 bg-transparent text-sm text-ink-200 outline-none placeholder:text-ink-500"
          />
        </CardContent>
      </Card>
    </div>
  );
}
