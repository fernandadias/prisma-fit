import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { SparkChart } from "@/components/mockup/spark-chart";
import { PhotoComparison } from "@/components/mockup/photo-comparison";
import { evolucaoPeso, evolucaoSupino, fotosProgresso } from "@/lib/mockup/data";

const marcos = [
  { data: "dom 12/04", titulo: "Melhor supino da carreira", desc: "60kg × 8 @ RPE 8 (+15kg desde janeiro)", accent: true },
  { data: "sáb 04/04", titulo: "-4,4kg desde início", desc: "De 64,2kg → 59,8kg em 9 semanas" },
  { data: "qui 27/03", titulo: "Cintura -4cm", desc: "72cm → 68cm desde a anamnese" },
  { data: "seg 17/03", titulo: "Streak de 10 treinos", desc: "Sequência mais longa até agora" },
];

const medidas = [
  { nome: "Cintura", atual: 68, inicial: 72, unit: "cm" },
  { nome: "Quadril", atual: 94, inicial: 97, unit: "cm" },
  { nome: "Coxa", atual: 56, inicial: 58, unit: "cm" },
  { nome: "Braço", atual: 29, inicial: 28, unit: "cm" },
];

export default function EvolucaoPage() {
  return (
    <div className="space-y-4 pt-2">
      <section>
        <p className="font-display text-xs uppercase tracking-[0.2em] text-lime-500">
          Evolução
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight">
          9 semanas de cutting
        </h1>
        <p className="mt-1 text-sm text-ink-400">
          Do início do bloco até hoje · 14/04/2026
        </p>
      </section>

      <Tabs defaultValue="corpo">
        <TabsList className="w-full">
          <TabsTrigger value="corpo" className="flex-1">
            Corpo
          </TabsTrigger>
          <TabsTrigger value="forca" className="flex-1">
            Força
          </TabsTrigger>
          <TabsTrigger value="timeline" className="flex-1">
            Marcos
          </TabsTrigger>
        </TabsList>

        <TabsContent value="corpo" className="mt-4 space-y-4">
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
              <CardTitle>Comparativo visual</CardTitle>
              <CardDescription>Antes · hoje — frontal, lateral, costas</CardDescription>
            </CardHeader>
            <CardContent>
              <PhotoComparison snapshots={fotosProgresso} defaultFromId="inicio" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Medidas</CardTitle>
              <CardDescription>Comparado ao dia 1</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {medidas.map((m) => {
                const delta = m.atual - m.inicial;
                const positive = delta >= 0;
                return (
                  <div
                    key={m.nome}
                    className="flex items-center justify-between rounded-lg border border-ink-800 bg-ink-900 px-3 py-2"
                  >
                    <div>
                      <div className="text-sm font-medium">{m.nome}</div>
                      <div className="text-xs text-ink-500">
                        era {m.inicial}
                        {m.unit}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-sm font-semibold">
                        {m.atual}
                        {m.unit}
                      </div>
                      <div
                        className={`text-xs ${
                          (m.nome === "Braço" ? positive : !positive)
                            ? "text-success"
                            : "text-ink-400"
                        }`}
                      >
                        {positive ? "+" : ""}
                        {delta}
                        {m.unit}
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forca" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Supino reto · top set</CardTitle>
              <CardDescription>Carga máxima por semana</CardDescription>
            </CardHeader>
            <CardContent>
              <SparkChart
                data={evolucaoSupino.map((p) => p.carga)}
                labels={evolucaoSupino.map((p) => p.semana)}
                suffix="kg"
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>PRs recentes</CardTitle>
              <CardDescription>Top 3 da quinzena</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { ex: "Supino reto", valor: "60kg × 8", delta: "+2,5kg" },
                { ex: "Agachamento", valor: "80kg × 6", delta: "+5kg" },
                { ex: "Remada curvada", valor: "50kg × 10", delta: "+2,5kg" },
              ].map((pr) => (
                <div
                  key={pr.ex}
                  className="flex items-center justify-between rounded-lg border border-ink-800 bg-ink-900 px-3 py-2"
                >
                  <div>
                    <div className="text-sm font-medium">{pr.ex}</div>
                    <div className="text-xs text-ink-500">{pr.valor}</div>
                  </div>
                  <Badge className="bg-lime-500/10 text-lime-500">
                    {pr.delta}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="mt-4 space-y-3">
          {marcos.map((m) => (
            <div
              key={m.titulo}
              className="relative rounded-lg border border-ink-800 bg-ink-900 p-4 pl-5"
            >
              <div
                className={`absolute inset-y-0 left-0 w-1 rounded-l-lg ${
                  m.accent ? "bg-lime-500" : "bg-ink-700"
                }`}
              />
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-ink-500">
                    {m.data}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold">{m.titulo}</div>
                  <p className="mt-0.5 text-xs text-ink-400">{m.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
