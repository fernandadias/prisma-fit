"use client";

import { useState } from "react";
import { Weight, Moon, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckinDetailDialog } from "@/components/mockup/checkin-detail-dialog";
import { checkinDetalhado } from "@/lib/mockup/data";

const items = [
  {
    data: "dom 12/04",
    fase: "Cutting · S6",
    peso: "59,8 kg",
    sono: "7h20",
    energia: "8/10",
  },
  {
    data: "dom 29/03",
    fase: "Cutting · S4",
    peso: "62,4 kg",
    sono: "6h50",
    energia: "7/10",
  },
  {
    data: "dom 15/03",
    fase: "Cutting · S2",
    peso: "63,6 kg",
    sono: "7h00",
    energia: "8/10",
  },
];

export function CheckinList() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="space-y-3">
        {items.map((c) => (
          <Card key={c.data}>
            <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-medium">{c.data}</div>
                <div className="text-xs text-ink-500">{c.fase}</div>
              </div>
              <div className="flex gap-6 text-sm">
                <Metric icon={<Weight className="size-3" />} label="Peso" value={c.peso} />
                <Metric icon={<Moon className="size-3" />} label="Sono" value={c.sono} />
                <Metric icon={<Heart className="size-3" />} label="Energia" value={c.energia} />
              </div>
              <Button variant="ghost" size="sm" onClick={() => setOpen(true)}>
                Ver detalhes
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <CheckinDetailDialog
        open={open}
        onOpenChange={setOpen}
        checkin={checkinDetalhado}
      />
    </>
  );
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1 text-xs uppercase tracking-wider text-ink-500">
        {icon}
        {label}
      </div>
      <div className="mt-1 font-medium">{value}</div>
    </div>
  );
}
