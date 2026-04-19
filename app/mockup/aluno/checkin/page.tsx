import { Camera, Moon, Battery, Dumbbell, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

export default function CheckinPage() {
  return (
    <div className="space-y-5 pt-2">
      <section>
        <p className="font-display text-xs uppercase tracking-[0.2em] text-lime-500">
          Check-in · quinzenal
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight">
          Como foi a quinzena?
        </h1>
        <p className="mt-1 text-sm text-ink-400">
          Responde em 5 min · 8 de 12 respondidas
        </p>
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-ink-800">
          <div className="h-full w-2/3 bg-lime-500" />
        </div>
      </section>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Dumbbell className="size-4 text-lime-500" />
            Antropometria
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Field label="Peso (kg)" suffix="kg">
            <Input type="number" defaultValue={59.8} step="0.1" />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Cintura (cm)">
              <Input type="number" defaultValue={68} />
            </Field>
            <Field label="Quadril (cm)">
              <Input type="number" defaultValue={94} />
            </Field>
            <Field label="Coxa (cm)">
              <Input type="number" defaultValue={56} />
            </Field>
            <Field label="Braço (cm)">
              <Input type="number" defaultValue={29} />
            </Field>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Moon className="size-4 text-lime-500" />
            Sono e recuperação
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-xs text-ink-400">
              Sono médio (1–10)
            </Label>
            <Scale value={7} />
          </div>
          <div>
            <Label className="text-xs text-ink-400">
              Estresse médio (1–10)
            </Label>
            <Scale value={5} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Battery className="size-4 text-lime-500" />
            Treino
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <Label className="text-xs text-ink-400">Disposição média</Label>
            <Scale value={8} />
          </div>
          <Field label="Alguma dor ou lesão nova?">
            <Textarea
              rows={2}
              placeholder="Descreva aqui se houver…"
              defaultValue="Desconforto leve no ombro direito no supino inclinado · passou ao aquecer."
            />
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Camera className="size-4 text-lime-500" />
            Fotos evolutivas
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid grid-cols-3 gap-2">
            {["Frontal", "Lateral", "Costas"].map((p, i) => (
              <div
                key={p}
                className="aspect-[3/4] overflow-hidden rounded-lg border border-dashed border-ink-700 bg-ink-800 p-2 text-center"
              >
                {i === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center gap-2">
                    <Check className="size-5 text-lime-500" />
                    <span className="text-[10px] text-lime-500">Enviada</span>
                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 text-ink-500">
                    <Camera className="size-5" />
                    <span className="text-[10px]">{p}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-[10px] text-ink-500">
            Confidencial · visível apenas para Fernanda e você.
          </p>
        </CardContent>
      </Card>

      <div className="sticky bottom-20 -mx-5 border-t border-ink-800 bg-ink-900/90 px-5 py-3 backdrop-blur">
        <div className="mb-2 flex items-center justify-between text-xs text-ink-500">
          <span>8 de 12 respostas</span>
          <Badge className="bg-lime-500/10 text-lime-500">
            Auto-salvo há 12s
          </Badge>
        </div>
        <Button className="w-full">Enviar check-in</Button>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  suffix?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <Label className="text-xs text-ink-400">{label}</Label>
      {children}
    </div>
  );
}

function Scale({ value }: { value: number }) {
  return (
    <div className="mt-2 flex gap-1">
      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
        <div
          key={n}
          className={`flex h-9 flex-1 items-center justify-center rounded-md border text-xs ${
            n <= value
              ? "border-lime-500/40 bg-lime-500/10 text-lime-500"
              : "border-ink-800 bg-ink-900 text-ink-600"
          }`}
        >
          {n}
        </div>
      ))}
    </div>
  );
}
