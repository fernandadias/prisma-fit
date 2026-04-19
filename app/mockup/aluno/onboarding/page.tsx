import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function OnboardingIndex() {
  return (
    <div className="flex h-full flex-col">
      <div className="pt-6 text-center">
        <p className="font-display text-xs uppercase tracking-[0.2em] text-lime-500">
          Bem-vinda ao Prisma Fit
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold leading-tight">
          Vamos montar seu perfil
          <br /> em 4 passos.
        </h1>
        <p className="mx-auto mt-3 max-w-[280px] text-sm text-ink-400">
          Sua anamnese é a base para cada treino, macro e conversa com a Fernanda.
        </p>
      </div>

      <div className="my-6 space-y-3">
        <Step num={1} titulo="Seus dados básicos" tempo="1 min" />
        <Step num={2} titulo="Histórico médico e lesões" tempo="2 min" />
        <Step num={3} titulo="Rotina, sono e alimentação" tempo="2 min" />
        <Step num={4} titulo="Objetivo e antropometria" tempo="2 min" />
      </div>

      <Card className="border-lime-500/30 bg-lime-500/5">
        <CardContent className="flex items-start gap-3 p-4">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-lime-500" />
          <p className="text-xs text-ink-300">
            Seus dados são confidenciais e usados só pelo seu time (Fernanda e
            parceiros do seu pacote). LGPD · dados sensíveis.
          </p>
        </CardContent>
      </Card>

      <div className="mt-auto space-y-3 pt-6">
        <Link
          href="/mockup/aluno/onboarding/dados"
          className="block"
        >
          <Button className="w-full">
            Começar
            <ArrowRight data-icon="inline-end" />
          </Button>
        </Link>
        <p className="text-center text-[11px] text-ink-500">
          Leva ~7 minutos · pode pausar e voltar depois.
        </p>
      </div>
    </div>
  );
}

function Step({
  num,
  titulo,
  tempo,
}: {
  num: number;
  titulo: string;
  tempo: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-ink-800 bg-ink-900 px-3 py-3">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink-800 font-display text-sm font-bold text-lime-500">
        {num}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium">{titulo}</div>
        <div className="text-[11px] text-ink-500">~{tempo}</div>
      </div>
      <Sparkles className="size-4 text-ink-600" />
    </div>
  );
}
