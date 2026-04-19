"use client";

import { useState } from "react";
import { Plus, Pencil, Users, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  pacotes as pacotesSeed,
  parceiros as parceirosSeed,
  dashboardStats,
} from "@/lib/mockup/data";
import {
  PacoteEditDialog,
  type PacoteForm,
} from "@/components/mockup/pacote-edit-dialog";
import {
  ParceiroEditDialog,
  type ParceiroForm,
} from "@/components/mockup/parceiro-edit-dialog";

type PacoteView = (typeof pacotesSeed)[number];
type ParceiroView = (typeof parceirosSeed)[number];

export default function PacotesPage() {
  const [pacotes, setPacotes] = useState<PacoteView[]>(pacotesSeed);
  const [parceiros, setParceiros] = useState<ParceiroView[]>(parceirosSeed);

  const [pacoteDialog, setPacoteDialog] = useState<{
    open: boolean;
    value: PacoteForm | null;
  }>({ open: false, value: null });
  const [parceiroDialog, setParceiroDialog] = useState<{
    open: boolean;
    value: ParceiroForm | null;
  }>({ open: false, value: null });

  const mrrTotal = pacotes.reduce((a, p) => a + p.mrr, 0);

  function openNovoPacote() {
    setPacoteDialog({ open: true, value: null });
  }

  function openEditPacote(p: PacoteView) {
    setPacoteDialog({ open: true, value: toPacoteForm(p, parceiros) });
  }

  function savePacote(form: PacoteForm) {
    setPacotes((prev) => {
      const parceirosLabels = form.parceiros.map((fp) => {
        const parc = parceiros.find((p) => p.id === fp.id);
        return `${parc?.nome ?? "Parceiro"} (${fp.split}%)`;
      });
      const existing = prev.find((p) => p.id === form.id);
      if (existing) {
        return prev.map((p) =>
          p.id === form.id
            ? {
                ...p,
                nome: form.nome,
                preco: form.preco,
                mrr: p.ativos * form.preco,
                parceiros: parceirosLabels,
              }
            : p,
        );
      }
      return [
        ...prev,
        {
          id: form.id,
          nome: form.nome,
          preco: form.preco,
          ativos: 0,
          mrr: 0,
          parceiros: parceirosLabels,
        },
      ];
    });
  }

  function deletePacote(id: string) {
    setPacotes((prev) => prev.filter((p) => p.id !== id));
  }

  function openNovoParceiro() {
    setParceiroDialog({ open: true, value: null });
  }

  function openEditParceiro(p: ParceiroView) {
    setParceiroDialog({
      open: true,
      value: {
        id: p.id,
        nome: p.nome,
        especialidade: p.especialidade,
        registro: "",
        email: "",
        splitPadrao: p.split,
        ativo: true,
      },
    });
  }

  function saveParceiro(form: ParceiroForm) {
    setParceiros((prev) => {
      const existing = prev.find((p) => p.id === form.id);
      const label =
        form.especialidade === "nutri"
          ? "Nutricionista esportiva"
          : form.especialidade === "psi"
            ? "Psicóloga esportiva"
            : "Outro";
      if (existing) {
        return prev.map((p) =>
          p.id === form.id
            ? {
                ...p,
                nome: form.nome,
                especialidade:
                  form.especialidade === "outro" ? p.especialidade : form.especialidade,
                especialidadeLabel: label,
                split: form.splitPadrao,
              }
            : p,
        );
      }
      return [
        ...prev,
        {
          id: form.id,
          nome: form.nome,
          especialidade:
            form.especialidade === "outro" ? "nutri" : form.especialidade,
          especialidadeLabel: label,
          alunos: 0,
          split: form.splitPadrao,
        },
      ];
    });
  }

  function deleteParceiro(id: string) {
    setParceiros((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
            Pacotes · parceiros
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">
            {pacotes.length} pacotes · {formatMoney(mrrTotal)} MRR
          </h1>
          <p className="mt-1 text-sm text-ink-400">
            Cobrança centralizada via Asaas · split automático para parceiros
          </p>
        </div>
        <Button onClick={openNovoPacote}>
          <Plus data-icon="inline-start" />
          Novo pacote
        </Button>
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {pacotes.map((p) => {
          const share = mrrTotal > 0 ? (p.mrr / mrrTotal) * 100 : 0;
          return (
            <Card key={p.id} className="relative">
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Editar pacote"
                className="absolute top-3 right-3 text-ink-400 hover:text-ink-50"
                onClick={() => openEditPacote(p)}
              >
                <Pencil />
              </Button>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 pr-10">
                  {p.nome}
                  {p.id === "full" && (
                    <Badge className="bg-lime-500/10 text-lime-500">
                      Flagship
                    </Badge>
                  )}
                </CardTitle>
                <CardDescription>
                  {p.ativos} alunas ativas · {share.toFixed(0)}% do MRR
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="font-display text-3xl font-bold">
                    {formatMoney(p.preco)}
                  </div>
                  <div className="text-xs text-ink-500">/mês · por aluna</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-ink-500">
                    MRR
                  </div>
                  <div className="font-display text-xl font-bold text-lime-500">
                    {formatMoney(p.mrr)}
                  </div>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-ink-800">
                  <div
                    className="h-full bg-lime-500"
                    style={{ width: `${share}%` }}
                  />
                </div>
                {p.parceiros.length > 0 ? (
                  <div className="space-y-1.5">
                    <div className="text-[10px] uppercase tracking-wider text-ink-500">
                      Split parceiros
                    </div>
                    {p.parceiros.map((pp) => (
                      <div
                        key={pp}
                        className="flex items-center gap-2 rounded-md border border-ink-800 bg-ink-900 px-2 py-1.5 text-xs"
                      >
                        <Percent className="size-3 text-lime-500" />
                        <span className="truncate">{pp}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-xs text-ink-500">
                    Sem split · 100% para a Fernanda.
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardTitle>Parceiros</CardTitle>
                <CardDescription>
                  Cadastrados e elegíveis para split automático
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={openNovoParceiro}>
                <Plus data-icon="inline-start" />
                Novo parceiro
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-ink-800 text-xs uppercase tracking-wider text-ink-500">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">Parceiro</th>
                  <th className="px-5 py-3 text-left font-medium">
                    Especialidade
                  </th>
                  <th className="px-5 py-3 text-left font-medium">Alunos</th>
                  <th className="px-5 py-3 text-left font-medium">Split</th>
                  <th className="px-5 py-3 text-left font-medium">
                    Repasse do mês
                  </th>
                  <th />
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-800">
                {parceiros.map((p) => (
                  <tr key={p.id} className="hover:bg-ink-800">
                    <td className="px-5 py-4 font-medium">{p.nome}</td>
                    <td className="px-5 py-4 text-ink-300">
                      {p.especialidadeLabel}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5 text-ink-300">
                        <Users className="size-3.5" />
                        {p.alunos}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <Badge className="bg-ink-900 text-ink-200 ring-1 ring-ink-700">
                        {p.split}%
                      </Badge>
                    </td>
                    <td className="px-5 py-4 font-mono text-lime-500">
                      {formatMoney(estimarRepasse(p.split, p.alunos))}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Editar parceiro"
                        onClick={() => openEditParceiro(p)}
                      >
                        <Pencil />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Integração Asaas</CardTitle>
            <CardDescription>
              Cobrança recorrente · split automático
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-lg border border-ink-800 bg-ink-900 px-3 py-2">
              <span className="text-ink-400">Status</span>
              <Badge className="bg-success/15 text-success ring-1 ring-success/30">
                Conectado
              </Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-ink-800 bg-ink-900 px-3 py-2">
              <span className="text-ink-400">Wallets cadastradas</span>
              <span className="font-medium">{parceiros.length + 1}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-ink-800 bg-ink-900 px-3 py-2">
              <span className="text-ink-400">Cobranças ativas</span>
              <span className="font-medium">{dashboardStats.alunosAtivos}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-ink-800 bg-ink-900 px-3 py-2">
              <span className="text-ink-400">Próximo ciclo</span>
              <span className="font-medium">01/05/2026</span>
            </div>
            <Button variant="outline" className="w-full">
              Abrir painel Asaas
            </Button>
          </CardContent>
        </Card>
      </div>

      <PacoteEditDialog
        open={pacoteDialog.open}
        onOpenChange={(o) => setPacoteDialog((s) => ({ ...s, open: o }))}
        pacote={pacoteDialog.value}
        onSave={savePacote}
        onDelete={deletePacote}
      />

      <ParceiroEditDialog
        open={parceiroDialog.open}
        onOpenChange={(o) => setParceiroDialog((s) => ({ ...s, open: o }))}
        parceiro={parceiroDialog.value}
        onSave={saveParceiro}
        onDelete={deleteParceiro}
      />
    </div>
  );
}

function toPacoteForm(p: PacoteView, parceiros: ParceiroView[]): PacoteForm {
  const items = p.parceiros.map((label) => {
    const match = label.match(/^(.*)\s*\((\d+)%\)$/);
    const nome = match?.[1]?.trim() ?? label;
    const split = match ? Number(match[2]) : 30;
    const parc = parceiros.find((x) => x.nome === nome);
    return { id: parc?.id ?? nome, split };
  });
  return {
    id: p.id,
    nome: p.nome,
    preco: p.preco,
    descricao: "",
    parceiros: items,
  };
}

function estimarRepasse(splitPct: number, alunos: number) {
  const ticketMedio = 820;
  return (splitPct / 100) * ticketMedio * alunos;
}

function formatMoney(v: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(v);
}
