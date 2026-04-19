"use client";

import { useState } from "react";
import { User } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FotoProgresso } from "@/lib/mockup/data";

const angulos = [
  { id: "frontal", label: "Frontal" },
  { id: "lateral", label: "Lateral" },
  { id: "costas", label: "Costas" },
];

const hueByAngle: Record<string, number> = {
  frontal: 140,
  lateral: 200,
  costas: 280,
};

export function PhotoComparison({
  snapshots,
  defaultFromId,
}: {
  snapshots: FotoProgresso[];
  defaultFromId?: string;
}) {
  const atual = snapshots[snapshots.length - 1];
  const candidatos = snapshots.filter((s) => s.id !== atual.id);
  const inicial =
    candidatos.find((c) => c.id === defaultFromId)?.id ?? candidatos[0]?.id ?? "";

  const [fromId, setFromId] = useState<string>(inicial);
  const from = snapshots.find((s) => s.id === fromId) ?? candidatos[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-ink-400">
          Comparando com o snapshot
          <span className="ml-1 text-ink-200">{from?.label}</span>
        </div>
        <Select value={fromId} onValueChange={(v) => setFromId(v ?? "")}>
          <SelectTrigger size="sm" className="w-44">
            <SelectValue placeholder="Comparar com" />
          </SelectTrigger>
          <SelectContent>
            {candidatos.map((s) => (
              <SelectItem key={s.id} value={s.id}>
                {s.label} · {s.data}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <SnapshotHeader label="Antes" snapshot={from} />
        <SnapshotHeader label="Hoje" snapshot={atual} highlight />
      </div>

      <div className="space-y-3">
        {angulos.map((a) => (
          <div key={a.id} className="grid grid-cols-2 gap-3">
            <PhotoCell angulo={a.id} data={from?.data ?? ""} angleLabel={a.label} />
            <PhotoCell angulo={a.id} data={atual.data} angleLabel={a.label} />
          </div>
        ))}
      </div>

      <p className="text-[11px] text-ink-500">
        Fotos originais são armazenadas com consentimento explícito e ficam
        visíveis apenas para a aluna e para a Fernanda.
      </p>
    </div>
  );
}

function SnapshotHeader({
  label,
  snapshot,
  highlight = false,
}: {
  label: string;
  snapshot?: FotoProgresso;
  highlight?: boolean;
}) {
  if (!snapshot) return <div />;
  return (
    <div
      className={
        highlight
          ? "rounded-lg border border-lime-500/30 bg-lime-500/5 p-3"
          : "rounded-lg border border-ink-800 p-3"
      }
    >
      <div className="text-[10px] uppercase tracking-wider text-ink-500">
        {label}
      </div>
      <div className="mt-1 font-display font-semibold text-ink-50">
        {snapshot.label}
      </div>
      <div className="mt-0.5 text-[11px] text-ink-400">
        {snapshot.data} · {snapshot.peso} · {snapshot.fase}
      </div>
    </div>
  );
}

function PhotoCell({
  angulo,
  angleLabel,
  data,
}: {
  angulo: string;
  angleLabel: string;
  data: string;
}) {
  const hue = hueByAngle[angulo] ?? 140;
  return (
    <div
      className="relative flex aspect-[3/4] flex-col items-center justify-center overflow-hidden rounded-lg border border-ink-800"
      style={{
        background: `linear-gradient(160deg, hsl(${hue} 30% 18%) 0%, hsl(${hue} 20% 10%) 100%)`,
      }}
    >
      <User className="size-10 text-ink-600" strokeWidth={1.3} />
      <div className="mt-2 text-[10px] uppercase tracking-wider text-ink-500">
        {angleLabel}
      </div>
      <div className="absolute bottom-1.5 right-2 text-[10px] text-ink-500">
        {data}
      </div>
    </div>
  );
}
