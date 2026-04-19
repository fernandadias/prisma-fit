import Link from "next/link";
import { Plus, Filter, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { alunos } from "@/lib/mockup/data";
import { StatusBadge } from "@/components/mockup/status-badge";

export default function AlunosPage() {
  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
            Alunas
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">
            {alunos.length} alunas ativas
          </h1>
          <p className="mt-1 text-sm text-ink-400">
            Ordene, filtre e agrupe por status, pacote ou fase.
          </p>
        </div>
        <Button>
          <Plus data-icon="inline-start" />
          Nova aluna
        </Button>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <Input className="h-9 max-w-sm" placeholder="Buscar por nome…" />
        <Select defaultValue="todos">
          <SelectTrigger size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos os pacotes</SelectItem>
            <SelectItem value="treino">Treino</SelectItem>
            <SelectItem value="treino-nutri">Treino + Nutri</SelectItem>
            <SelectItem value="treino-psi">Treino + Psi</SelectItem>
            <SelectItem value="full">Full</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="todos-status">
          <SelectTrigger size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos-status">Todos os status</SelectItem>
            <SelectItem value="em-dia">Em dia</SelectItem>
            <SelectItem value="pendente">Pendente</SelectItem>
            <SelectItem value="atrasado">Atrasado</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm">
          <Filter data-icon="inline-start" />
          Mais filtros
        </Button>
      </div>

      <Card className="p-0">
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead className="bg-ink-800 text-xs uppercase tracking-wider text-ink-500">
              <tr>
                <Th className="text-left">Aluna</Th>
                <Th className="text-left">Objetivo · fase</Th>
                <Th className="text-left">Pacote</Th>
                <Th className="text-left">Peso</Th>
                <Th className="text-left">Check-in</Th>
                <Th className="text-left">Status</Th>
                <Th />
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-800">
              {alunos.map((a) => (
                <tr
                  key={a.id}
                  className="transition-colors hover:bg-ink-800"
                >
                  <Td>
                    <Link
                      href={`/mockup/crm/alunos/${a.id}`}
                      className="flex items-center gap-3"
                    >
                      <Avatar className="size-9">
                        <AvatarImage
                          src={`https://i.pravatar.cc/80?img=${a.avatarSeed}`}
                          alt={a.nome}
                        />
                        <AvatarFallback>{initials(a.nome)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{a.nome}</div>
                        <div className="text-xs text-ink-500">
                          Desde {a.inicio}
                        </div>
                      </div>
                    </Link>
                  </Td>
                  <Td>
                    <div>{a.objetivo}</div>
                    <div className="text-xs text-ink-500">{a.fase}</div>
                  </Td>
                  <Td>
                    <span className="font-medium">{a.pacoteLabel}</span>
                  </Td>
                  <Td>
                    <div className="font-medium">{a.peso.toFixed(1)}kg</div>
                    <div className="text-xs text-ink-500">
                      {formatDelta(a.peso - a.pesoInicial)} desde início
                    </div>
                  </Td>
                  <Td>
                    <div className="text-sm">{a.proximoCheckin}</div>
                  </Td>
                  <Td>
                    <StatusBadge status={a.status} />
                  </Td>
                  <Td className="text-right">
                    <ChevronRight className="ml-auto size-4 text-ink-500" />
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

function Th({
  children,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <th className={`px-5 py-3 font-medium ${className}`}>{children}</th>
  );
}

function Td({
  children,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return <td className={`px-5 py-4 ${className}`}>{children}</td>;
}

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function formatDelta(kg: number) {
  const abs = Math.abs(kg).toFixed(1);
  if (kg === 0) return "±0,0kg";
  return kg > 0 ? `+${abs}kg` : `−${abs}kg`;
}
