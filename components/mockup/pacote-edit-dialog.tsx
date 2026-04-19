"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { parceiros as parceirosMock } from "@/lib/mockup/data";

export type PacoteForm = {
  id: string;
  nome: string;
  preco: number;
  descricao: string;
  parceiros: Array<{ id: string; split: number }>;
};

export function PacoteEditDialog({
  open,
  onOpenChange,
  pacote,
  onSave,
  onDelete,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pacote: PacoteForm | null;
  onSave: (pacote: PacoteForm) => void;
  onDelete?: (id: string) => void;
}) {
  const isNew = !pacote || pacote.id === "";
  const [form, setForm] = useState<PacoteForm>(empty());

  useEffect(() => {
    if (open) setForm(pacote ?? empty());
  }, [open, pacote]);

  function toggleParceiro(id: string, checked: boolean) {
    setForm((prev) => ({
      ...prev,
      parceiros: checked
        ? [...prev.parceiros, { id, split: 30 }]
        : prev.parceiros.filter((p) => p.id !== id),
    }));
  }

  function setSplit(id: string, split: number) {
    setForm((prev) => ({
      ...prev,
      parceiros: prev.parceiros.map((p) => (p.id === id ? { ...p, split } : p)),
    }));
  }

  function handleSave() {
    if (!form.nome.trim()) {
      toast.error("Dê um nome ao pacote.");
      return;
    }
    onSave({
      ...form,
      id: form.id || slug(form.nome),
    });
    toast.success(isNew ? "Pacote criado." : "Pacote atualizado.");
    onOpenChange(false);
  }

  function handleDelete() {
    if (!pacote || !onDelete) return;
    onDelete(pacote.id);
    toast.success("Pacote excluído.");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isNew ? "Novo pacote" : "Editar pacote"}</DialogTitle>
          <DialogDescription>
            Defina nome, preço, descrição e quais parceiros entram no split.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="pacote-nome">Nome</Label>
            <Input
              id="pacote-nome"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="ex: Treino + Nutri"
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="pacote-preco">Preço mensal</Label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-sm text-ink-500">
                R$
              </span>
              <Input
                id="pacote-preco"
                type="number"
                min={0}
                step={10}
                value={form.preco}
                onChange={(e) =>
                  setForm({ ...form, preco: Number(e.target.value) })
                }
                className="pl-10"
              />
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="pacote-desc">Descrição</Label>
            <Textarea
              id="pacote-desc"
              value={form.descricao}
              onChange={(e) =>
                setForm({ ...form, descricao: e.target.value })
              }
              placeholder="O que está incluso, para quem é indicado."
              rows={3}
            />
          </div>

          <div className="grid gap-2">
            <Label>Parceiros inclusos</Label>
            <div className="space-y-2 rounded-lg border border-ink-800 p-3">
              {parceirosMock.map((p) => {
                const selecionado = form.parceiros.find((x) => x.id === p.id);
                return (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-3"
                  >
                    <label className="flex items-center gap-2.5 text-sm">
                      <Checkbox
                        checked={!!selecionado}
                        onCheckedChange={(v) =>
                          toggleParceiro(p.id, v === true)
                        }
                      />
                      <span>{p.nome}</span>
                      <span className="text-xs text-ink-500">
                        · {p.especialidadeLabel}
                      </span>
                    </label>
                    {selecionado ? (
                      <div className="flex items-center gap-1">
                        <Input
                          type="number"
                          min={0}
                          max={100}
                          value={selecionado.split}
                          onChange={(e) =>
                            setSplit(p.id, Number(e.target.value))
                          }
                          className="h-8 w-20 text-right"
                        />
                        <span className="text-xs text-ink-500">%</span>
                      </div>
                    ) : (
                      <span className="text-xs text-ink-600">—</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <DialogFooter className="sm:justify-between">
          {!isNew && onDelete ? (
            <Button
              variant="ghost"
              onClick={handleDelete}
              className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 data-icon="inline-start" />
              Excluir pacote
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <DialogClose render={<Button variant="outline" />}>
              Cancelar
            </DialogClose>
            <Button onClick={handleSave}>Salvar</Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function empty(): PacoteForm {
  return { id: "", nome: "", preco: 0, descricao: "", parceiros: [] };
}

function slug(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
