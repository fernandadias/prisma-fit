import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function DadosPage() {
  return (
    <div className="flex h-full flex-col">
      <section className="pt-4">
        <p className="text-[11px] uppercase tracking-wider text-ink-500">
          Passo 1 de 4
        </p>
        <div className="mt-2 flex gap-1.5">
          <div className="h-1 flex-1 rounded-full bg-lime-500" />
          <div className="h-1 flex-1 rounded-full bg-ink-800" />
          <div className="h-1 flex-1 rounded-full bg-ink-800" />
          <div className="h-1 flex-1 rounded-full bg-ink-800" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-bold">
          Seus dados básicos
        </h1>
        <p className="mt-1 text-sm text-ink-400">
          Só pra gente se conhecer melhor.
        </p>
      </section>

      <form className="mt-6 space-y-4">
        <div className="space-y-1">
          <Label className="text-xs text-ink-400">Nome completo</Label>
          <Input defaultValue="Mariana Lopes" />
        </div>
        <div className="space-y-1">
          <Label className="text-xs text-ink-400">Data de nascimento</Label>
          <Input type="date" defaultValue="1994-08-12" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-ink-400">Altura (cm)</Label>
            <Input type="number" defaultValue={166} />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-ink-400">Peso atual (kg)</Label>
            <Input type="number" defaultValue={64.2} step="0.1" />
          </div>
        </div>
        <div className="space-y-1">
          <Label className="text-xs text-ink-400">Cidade</Label>
          <Input defaultValue="São Paulo · SP" />
        </div>
        <div className="space-y-1">
          <Label className="text-xs text-ink-400">Experiência com musculação</Label>
          <Select defaultValue="intermediaria">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="iniciante">Iniciante · &lt; 1 ano</SelectItem>
              <SelectItem value="intermediaria">
                Intermediária · 1–3 anos
              </SelectItem>
              <SelectItem value="avancada">Avançada · 3+ anos</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </form>

      <div className="mt-auto flex gap-3 pt-8">
        <Link href="/mockup/aluno/onboarding" className="flex-1">
          <Button variant="outline" className="w-full">
            <ArrowLeft data-icon="inline-start" />
            Voltar
          </Button>
        </Link>
        <Link href="/mockup/aluno/anamnese" className="flex-[2]">
          <Button className="w-full">
            Continuar
            <ArrowRight data-icon="inline-end" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
