import { CheckCircle2, TriangleAlert, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Status = "em-dia" | "pendente" | "atrasado";

const config: Record<
  Status,
  { label: string; className: string; icon: typeof CheckCircle2 }
> = {
  "em-dia": {
    label: "Em dia",
    className: "bg-success/15 text-success ring-1 ring-success/30",
    icon: CheckCircle2,
  },
  pendente: {
    label: "Pendente",
    className: "bg-warning/15 text-warning ring-1 ring-warning/30",
    icon: TriangleAlert,
  },
  atrasado: {
    label: "Atrasado",
    className: "bg-error/15 text-error ring-1 ring-error/30",
    icon: XCircle,
  },
};

export function StatusBadge({ status }: { status: Status }) {
  const { label, className, icon: Icon } = config[status];
  return (
    <Badge className={className}>
      <Icon className="size-3" />
      {label}
    </Badge>
  );
}
