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
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type ParceiroForm = {
  id: string;
  nome: string;
  especialidade: "nutri" | "psi" | "outro";
  registro: string;
  email: string;
  splitPadrao: number;
  ativo: boolean;
};

const especialidadeLabels: Record<ParceiroForm["especialidade"], string> = {
  nutri: "Nutricionista",
  psi: "Psicóloga",
  outro: "Outro",
};

export function ParceiroEditDialog({
  open,
  onOpenChange,
  parceiro,
  onSave,
  onDelete,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  parceiro: ParceiroForm | null;
  onSave: (parceiro: ParceiroForm) => void;
  onDelete?: (id: string) => void;
}) {
  const isNew = !parceiro || parceiro.id === "";
  const [form, setForm] = useState<ParceiroForm>(empty());

  useEffect(() => {
    if (open) setForm(parceiro ?? empty());
  }, [open, parceiro]);

  function handleSave() {
    if (!form.nome.trim()) {
      toast.error("Informe o nome do parceiro.");
      return;
    }
    onSave({ ...form, id: form.id || slug(form.nome) });
    toast.success(isNew ? "Parceiro cadastrado." : "Parceiro atualizado.");
    onOpenChange(false);
  }

  function handleDelete() {
    if (!parceiro || !onDelete) return;
    onDelete(parceiro.id);
    toast.success("Parceiro removido.");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isNew ? "Novo parceiro" : "Editar parceiro"}
          </DialogTitle>
          <DialogDescription>
            Cadastre um profissional parceiro que entra nos pacotes via split.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="parc-nome">Nome completo</Label>
            <Input
              id="parc-nome"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="ex: Dra. Daniela Moura"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="parc-esp">Especialidade</Label>
              <Select
                value={form.especialidade}
                onValueChange={(v) =>
                  setForm({
                    ...form,
                    especialidade: (v ?? "outro") as ParceiroForm["especialidade"],
                  })
                }
              >
                <SelectTrigger id="parc-esp" className="w-full">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(especialidadeLabels) as Array<ParceiroForm["especialidade"]>).map((k) => (
                    <SelectItem key={k} value={k}>
                      {especialidadeLabels[k]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="parc-reg">Registro (CRN/CRP)</Label>
              <Input
                id="parc-reg"
                value={form.registro}
                onChange={(e) =>
                  setForm({ ...form, registro: e.target.value })
                }
                placeholder="ex: CRN 12345"
              />
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="parc-email">Email</Label>
            <Input
              id="parc-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="parceiro@dominio.com"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="parc-split">Split padrão (%)</Label>
              <Input
                id="parc-split"
                type="number"
                min={0}
                max={100}
                value={form.splitPadrao}
                onChange={(e) =>
                  setForm({ ...form, splitPadrao: Number(e.target.value) })
                }
              />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-ink-800 px-3 py-2">
              <div>
                <div className="text-sm font-medium">Ativo</div>
                <div className="text-xs text-ink-500">
                  Recebe novos alunos automaticamente
                </div>
              </div>
              <Switch
                checked={form.ativo}
                onCheckedChange={(v) =>
                  setForm({ ...form, ativo: v === true })
                }
              />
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
              Excluir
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

function empty(): ParceiroForm {
  return {
    id: "",
    nome: "",
    especialidade: "nutri",
    registro: "",
    email: "",
    splitPadrao: 30,
    ativo: true,
  };
}

function slug(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
