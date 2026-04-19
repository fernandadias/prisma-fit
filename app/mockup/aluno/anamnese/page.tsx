import { CheckCircle2, Circle, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const secoes = [
  {
    titulo: "Dados pessoais",
    status: "done",
    itens: ["Nome, idade, contato", "Altura, peso inicial", "Emergência"],
  },
  {
    titulo: "Histórico médico",
    status: "done",
    itens: [
      "Lesão antiga no joelho direito (2022, sem restrição atual)",
      "Rinite · uso de antihistamínico sazonal",
      "Sem cirurgias",
    ],
  },
  {
    titulo: "Rotina",
    status: "done",
    itens: [
      "Acorda 06:00 · dorme 23:00",
      "Trabalha sentada (CLT · 8h/dia)",
      "Disponível para treinar: manhã cedo",
    ],
  },
  {
    titulo: "Alimentação",
    status: "done",
    itens: [
      "Acompanhamento com Dra. Daniela",
      "3 refeições + 2 snacks",
      "Suplementação: whey, creatina 5g, ômega-3",
    ],
  },
  {
    titulo: "Objetivo",
    status: "done",
    itens: [
      "Primeira competição amador em julho/2026",
      "Prioridade: braços e posterior de coxa",
      "Já fez cutting antes (2024)",
    ],
  },
  {
    titulo: "Antropometria basal",
    status: "done",
    itens: [
      "Peso 64,2kg · Altura 1,66m",
      "7 dobras (Jackson-Pollock) · 18,2%",
      "Cintura 72 · Quadril 97 · Coxa 58 · Braço 28",
    ],
  },
];

export default function AnamnesePage() {
  return (
    <div className="space-y-4 pt-2">
      <section>
        <p className="font-display text-xs uppercase tracking-[0.2em] text-lime-500">
          Perfil · anamnese
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight">
          Mariana Lopes
        </h1>
        <p className="mt-1 text-sm text-ink-400">
          Anamnese preenchida em jan/2026 · atualizar a cada 3 meses
        </p>
      </section>

      <Card className="border-lime-500/30 bg-lime-500/5">
        <CardContent className="flex items-center gap-3 p-4">
          <CheckCircle2 className="size-5 shrink-0 text-lime-500" />
          <div className="flex-1">
            <div className="text-sm font-medium">Anamnese completa</div>
            <div className="text-xs text-ink-400">
              48 de 48 perguntas · última revisão há 3 meses
            </div>
          </div>
          <Button variant="outline" size="sm">
            Revisar
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {secoes.map((s) => (
          <Card key={s.titulo}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-sm">
                  {s.status === "done" ? (
                    <CheckCircle2 className="size-4 text-lime-500" />
                  ) : (
                    <Circle className="size-4 text-ink-600" />
                  )}
                  {s.titulo}
                </CardTitle>
                <Badge className="bg-ink-800 text-ink-400 ring-1 ring-ink-700">
                  {s.itens.length} itens
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1 text-sm text-ink-300">
                {s.itens.map((i) => (
                  <li
                    key={i}
                    className="border-l-2 border-ink-800 pl-3 text-ink-300"
                  >
                    {i}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Lock className="size-4 text-ink-500" />
            Privacidade
          </CardTitle>
          <CardDescription>LGPD · dados sensíveis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-xs text-ink-400">
          <p>
            Suas respostas de anamnese, medidas e fotos são visíveis somente para
            Fernanda e para parceiros ativos do seu pacote (atualmente: Dra.
            Daniela Moura e Ana Paula Ferreira).
          </p>
          <Button variant="ghost" size="sm" className="px-0 text-lime-500">
            Gerenciar consentimentos
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
