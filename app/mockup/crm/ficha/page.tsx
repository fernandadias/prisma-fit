import {
  Plus,
  GripVertical,
  Copy,
  Trash2,
  Search,
  BookOpen,
  Dumbbell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const bibliotecaCategorias = [
  { label: "Peito", count: 12 },
  { label: "Costas", count: 18 },
  { label: "Ombro", count: 9 },
  { label: "Perna", count: 22 },
  { label: "Braço", count: 14 },
  { label: "Core", count: 8 },
];

const bibliotecaExercicios = [
  { nome: "Supino reto barra", grupo: "Peito", tag: "composto" },
  { nome: "Supino inclinado halteres", grupo: "Peito", tag: "composto" },
  { nome: "Crucifixo máquina", grupo: "Peito", tag: "isolado" },
  { nome: "Crossover polia", grupo: "Peito", tag: "isolado" },
  { nome: "Paralelas", grupo: "Peito", tag: "composto" },
  { nome: "Flexão arquer", grupo: "Peito", tag: "calistenia" },
];

type Ex = {
  nome: string;
  series: number;
  reps: string;
  rpe: string;
  obs?: string;
};

const ficha: { nome: string; exercicios: Ex[] }[] = [
  {
    nome: "Upper A",
    exercicios: [
      { nome: "Supino reto barra", series: 4, reps: "6–8", rpe: "8" },
      { nome: "Supino inclinado halteres", series: 3, reps: "8–10", rpe: "8" },
      { nome: "Crucifixo máquina", series: 3, reps: "10–12", rpe: "9", obs: "Aperto 1s no topo" },
      { nome: "Desenvolvimento militar", series: 3, reps: "6–8", rpe: "8" },
      { nome: "Elevação lateral", series: 4, reps: "12–15", rpe: "9" },
      { nome: "Tríceps corda", series: 3, reps: "10–12", rpe: "9", obs: "Drop-set na última" },
    ],
  },
  {
    nome: "Lower A",
    exercicios: [
      { nome: "Agachamento livre", series: 4, reps: "5–7", rpe: "8" },
      { nome: "Leg press 45°", series: 3, reps: "8–10", rpe: "8" },
      { nome: "Cadeira extensora", series: 3, reps: "12–15", rpe: "9" },
      { nome: "Stiff com halteres", series: 3, reps: "8–10", rpe: "8" },
      { nome: "Mesa flexora", series: 3, reps: "10–12", rpe: "9" },
    ],
  },
];

export default function FichaBuilderPage() {
  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
            Ficha builder
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">
            Upper/Lower · 4x semana
          </h1>
          <p className="mt-1 text-sm text-ink-400">
            Atribuída a <span className="text-ink-200">Mariana Lopes</span> · Bloco
            1 · Semanas 1–4 · 22 exercícios
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Duplicar</Button>
          <Button variant="outline">Salvar template</Button>
          <Button>Publicar para aluna</Button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <aside className="col-span-4 space-y-4">
          <Card>
            <CardHeader className="gap-1">
              <CardTitle className="flex items-center gap-2 text-sm">
                <BookOpen className="size-4" />
                Biblioteca
              </CardTitle>
              <CardDescription>83 exercícios · só texto e foto</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-500" />
                <Input placeholder="Buscar exercício…" className="pl-9" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {bibliotecaCategorias.map((c) => (
                  <Badge
                    key={c.label}
                    className="bg-ink-800 text-ink-300 ring-1 ring-ink-700 hover:bg-ink-700"
                  >
                    {c.label}
                    <span className="ml-1 text-[10px] text-ink-500">
                      {c.count}
                    </span>
                  </Badge>
                ))}
              </div>
              <div className="space-y-1">
                {bibliotecaExercicios.map((e) => (
                  <div
                    key={e.nome}
                    className="flex cursor-grab items-center gap-3 rounded-lg border border-ink-800 bg-ink-900 px-3 py-2 transition-colors hover:border-lime-500/30 hover:bg-ink-800"
                  >
                    <GripVertical className="size-4 text-ink-600" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">
                        {e.nome}
                      </div>
                      <div className="text-xs text-ink-500">
                        {e.grupo} · {e.tag}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Plus data-icon="inline-start" />
                Novo exercício
              </Button>
            </CardContent>
          </Card>
        </aside>

        <section className="col-span-8 space-y-4">
          <Card>
            <CardHeader>
              <Tabs defaultValue="upper-a">
                <TabsList>
                  <TabsTrigger value="upper-a">Upper A</TabsTrigger>
                  <TabsTrigger value="lower-a">Lower A</TabsTrigger>
                  <TabsTrigger value="upper-b">Upper B</TabsTrigger>
                  <TabsTrigger value="lower-b">Lower B</TabsTrigger>
                  <TabsTrigger value="novo">
                    <Plus className="size-3" />
                    Novo dia
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="upper-a" className="mt-4 space-y-3">
                  <DiaHeader nome="Upper A" foco="Peito · tríceps · ombro" />
                  <ExerciseTable exercicios={ficha[0].exercicios} />
                </TabsContent>

                <TabsContent value="lower-a" className="mt-4 space-y-3">
                  <DiaHeader nome="Lower A" foco="Quadríceps · posterior" />
                  <ExerciseTable exercicios={ficha[1].exercicios} />
                </TabsContent>

                <TabsContent value="upper-b" className="mt-4 py-12 text-center text-sm text-ink-500">
                  Arraste exercícios da biblioteca para começar.
                </TabsContent>

                <TabsContent value="lower-b" className="mt-4 py-12 text-center text-sm text-ink-500">
                  Arraste exercícios da biblioteca para começar.
                </TabsContent>
              </Tabs>
            </CardHeader>
          </Card>
        </section>
      </div>
    </div>
  );
}

function DiaHeader({ nome, foco }: { nome: string; foco: string }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="flex items-center gap-2">
          <Dumbbell className="size-4 text-lime-500" />
          <h3 className="font-display text-lg font-semibold">{nome}</h3>
        </div>
        <p className="text-xs text-ink-500">{foco}</p>
      </div>
      <div className="flex gap-1">
        <Select defaultValue="1x">
          <SelectTrigger size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1x">1x na semana</SelectItem>
            <SelectItem value="2x">2x na semana</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

function ExerciseTable({ exercicios }: { exercicios: Ex[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-ink-800">
      <table className="w-full text-sm">
        <thead className="bg-ink-800 text-xs uppercase tracking-wider text-ink-500">
          <tr>
            <th className="w-10 px-3 py-2" />
            <th className="px-3 py-2 text-left font-medium">Exercício</th>
            <th className="w-16 px-3 py-2 text-left font-medium">Séries</th>
            <th className="w-20 px-3 py-2 text-left font-medium">Reps</th>
            <th className="w-16 px-3 py-2 text-left font-medium">RPE</th>
            <th className="w-20 px-3 py-2" />
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-800">
          {exercicios.map((e, i) => (
            <tr key={i} className="hover:bg-ink-800">
              <td className="px-3 py-3 text-center">
                <GripVertical className="mx-auto size-4 text-ink-600" />
              </td>
              <td className="px-3 py-3">
                <div className="font-medium">{e.nome}</div>
                {e.obs && (
                  <div className="text-xs text-ink-500">{e.obs}</div>
                )}
              </td>
              <td className="px-3 py-3 font-mono">{e.series}</td>
              <td className="px-3 py-3 font-mono">{e.reps}</td>
              <td className="px-3 py-3 font-mono">{e.rpe}</td>
              <td className="px-3 py-3">
                <div className="flex items-center justify-end gap-1 text-ink-600">
                  <Copy className="size-4 hover:text-ink-300" />
                  <Trash2 className="size-4 hover:text-error" />
                </div>
              </td>
            </tr>
          ))}
          <tr>
            <td colSpan={6} className="px-3 py-2">
              <Button variant="ghost" size="sm" className="w-full text-ink-500">
                <Plus data-icon="inline-start" />
                Adicionar exercício
              </Button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
