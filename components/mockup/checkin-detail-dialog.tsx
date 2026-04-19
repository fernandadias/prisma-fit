"use client";

import { ReactNode } from "react";
import {
  Weight,
  Ruler,
  Moon,
  Activity,
  Flame,
  Utensils,
  Dumbbell,
  AlertTriangle,
  Camera,
  MessageSquareQuote,
  NotebookPen,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { StatusBadge } from "@/components/mockup/status-badge";
import type { CheckinDetalhado } from "@/lib/mockup/data";

export function CheckinDetailDialog({
  open,
  onOpenChange,
  checkin,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  checkin: CheckinDetalhado;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <DialogTitle>Check-in {checkin.data}</DialogTitle>
            <StatusBadge status={checkin.status} />
          </div>
          <DialogDescription>{checkin.fase}</DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <Section titulo="Antropometria" icon={<Ruler className="size-4" />}>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              <Metric icon={<Weight className="size-3" />} label="Peso" value={checkin.antropometria.peso} />
              <Metric icon={<Ruler className="size-3" />} label="Cintura" value={checkin.antropometria.cintura} />
              <Metric icon={<Ruler className="size-3" />} label="Quadril" value={checkin.antropometria.quadril} />
              <Metric icon={<Ruler className="size-3" />} label="Coxa" value={checkin.antropometria.coxa} />
              <Metric icon={<Ruler className="size-3" />} label="Braço" value={checkin.antropometria.braco} />
            </div>
          </Section>

          <Section titulo="Sono e recuperação" icon={<Moon className="size-4" />}>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Scale icon={<Moon className="size-3" />} label="Sono" value={checkin.bemEstar.sono} />
              <Scale icon={<Activity className="size-3" />} label="Estresse" value={checkin.bemEstar.estresse} inverted />
              <Scale icon={<Flame className="size-3" />} label="Energia" value={checkin.bemEstar.energia} />
              <Scale icon={<Utensils className="size-3" />} label="Fome" value={checkin.bemEstar.fome} />
            </div>
          </Section>

          <Section titulo="Treino" icon={<Dumbbell className="size-4" />}>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <Scale
                  icon={<Dumbbell className="size-3" />}
                  label="Disposição"
                  value={checkin.treino.disposicao}
                />
              </div>
              <TextRow
                icon={<AlertTriangle className="size-3" />}
                label="Dor"
                text={checkin.treino.dor}
              />
              <TextRow
                icon={<AlertTriangle className="size-3" />}
                label="Lesão"
                text={checkin.treino.lesao}
              />
            </div>
          </Section>

          <Section titulo="Fotos" icon={<Camera className="size-4" />}>
            <div className="grid grid-cols-3 gap-3">
              {checkin.fotos.map((f, i) => (
                <div
                  key={`${f.angulo}-${i}`}
                  className="relative flex aspect-[3/4] flex-col items-center justify-center overflow-hidden rounded-lg border border-ink-800 bg-ink-900"
                >
                  <Camera className="size-6 text-ink-600" />
                  <div className="mt-2 text-[10px] uppercase tracking-wider text-ink-500">
                    {f.angulo}
                  </div>
                  <div className="absolute bottom-1.5 right-2 text-[10px] text-ink-500">
                    {f.data}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section titulo="Nota da aluna" icon={<MessageSquareQuote className="size-4" />}>
            <p className="rounded-lg border border-ink-800 bg-ink-900 p-3 text-sm text-ink-200">
              {checkin.notaAluna}
            </p>
          </Section>

          <Section titulo="Nota da Fernanda" icon={<NotebookPen className="size-4" />}>
            <p className="rounded-lg border border-lime-500/20 bg-lime-500/5 p-3 text-sm text-ink-100">
              {checkin.notaFernanda}
            </p>
          </Section>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Section({
  titulo,
  icon,
  children,
}: {
  titulo: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="space-y-2">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-ink-500">
        {icon}
        {titulo}
      </div>
      {children}
    </section>
  );
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-ink-800 bg-ink-900 p-2.5">
      <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-ink-500">
        {icon}
        {label}
      </div>
      <div className="mt-1 font-display text-sm font-semibold">{value}</div>
    </div>
  );
}

function Scale({
  icon,
  label,
  value,
  inverted = false,
}: {
  icon: ReactNode;
  label: string;
  value: number;
  inverted?: boolean;
}) {
  const good = inverted ? value <= 4 : value >= 7;
  const bar = Math.round((value / 10) * 100);
  return (
    <div className="rounded-lg border border-ink-800 bg-ink-900 p-2.5">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-ink-500">
        <span className="flex items-center gap-1">
          {icon}
          {label}
        </span>
        <span className={good ? "text-success" : "text-ink-400"}>
          {value}/10
        </span>
      </div>
      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-ink-800">
        <div
          className={`h-full rounded-full ${
            good ? "bg-success" : "bg-lime-500/70"
          }`}
          style={{ width: `${bar}%` }}
        />
      </div>
    </div>
  );
}

function TextRow({
  icon,
  label,
  text,
}: {
  icon: ReactNode;
  label: string;
  text: string;
}) {
  return (
    <div className="rounded-lg border border-ink-800 bg-ink-900 p-3">
      <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-ink-500">
        {icon}
        {label}
      </div>
      <div className="mt-1 text-sm text-ink-200">{text}</div>
    </div>
  );
}
