"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  CheckCircle2,
  Info,
  TriangleAlert,
  XCircle,
  MoreHorizontal,
  Settings,
  LogOut,
  User,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export default function ComponentsPage() {
  const [checked, setChecked] = useState(true);
  const [switchOn, setSwitchOn] = useState(true);
  const [selectValue, setSelectValue] = useState("");
  const [progress] = useState(62);

  return (
    <main className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
      <header className="mb-16 flex flex-col gap-6 border-b border-ink-700 pb-10">
        <Link
          href="/design-system"
          className="w-fit font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500 hover:text-lime-400"
        >
          ← Design System
        </Link>
        <div>
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
            Components
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Component Library
          </h1>
          <p className="mt-4 max-w-2xl text-ink-400">
            Primitivas shadcn/ui + base-ui tematizadas com tokens Prisma Fit.
            Primary = verde-limão, base dark-first, tipografia display + sans.
          </p>
        </div>
        <Link
          href="/mockup/casos-de-uso"
          className="group flex items-center justify-between gap-4 rounded-xl border border-lime-500/30 bg-lime-500/5 p-5 transition-colors hover:border-lime-500/50"
        >
          <div>
            <div className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
              Rastro do produto
            </div>
            <div className="mt-1 font-display text-xl font-bold">
              Casos de uso cobertos
            </div>
            <p className="mt-1 text-sm text-ink-400">
              Status de cada feature por persona — implementado, parcial ou em
              breve.
            </p>
          </div>
          <span className="text-2xl text-lime-500 transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </header>

      <Section title="Button" eyebrow="01">
        <Subtitle>Variantes</Subtitle>
        <Row>
          <Button>Default</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </Row>

        <Subtitle>Tamanhos</Subtitle>
        <Row>
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button>Default</Button>
          <Button size="lg">Large</Button>
        </Row>

        <Subtitle>Estados</Subtitle>
        <Row>
          <Button>Default</Button>
          <Button disabled>Disabled</Button>
          <Button aria-invalid="true">Invalid</Button>
        </Row>

        <Subtitle>Com ícones</Subtitle>
        <Row>
          <Button>
            <CheckCircle2 data-icon="inline-start" />
            Salvar
          </Button>
          <Button variant="outline">
            Próximo
            <svg
              data-icon="inline-end"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden
            >
              <path
                d="M6 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Button>
          <Button size="icon" variant="outline" aria-label="Settings">
            <Settings />
          </Button>
        </Row>
      </Section>

      <Section title="Input & Textarea" eyebrow="02">
        <div className="grid gap-6 sm:grid-cols-2 max-w-3xl">
          <Field>
            <Label htmlFor="name">Nome</Label>
            <Input id="name" placeholder="Como você se chama?" />
          </Field>
          <Field>
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" type="email" placeholder="voce@exemplo.com" />
          </Field>
          <Field>
            <Label htmlFor="disabled">Desabilitado</Label>
            <Input id="disabled" disabled defaultValue="Não editável" />
          </Field>
          <Field>
            <Label htmlFor="error">Com erro</Label>
            <Input
              id="error"
              aria-invalid="true"
              defaultValue="texto inválido"
            />
            <Hint tone="error">Preenchimento obrigatório.</Hint>
          </Field>
          <div className="sm:col-span-2">
            <Field>
              <Label htmlFor="bio">Observações</Label>
              <Textarea
                id="bio"
                rows={4}
                placeholder="Alguma informação relevante sobre seu aluno?"
              />
            </Field>
          </div>
        </div>
      </Section>

      <Section title="Select" eyebrow="03">
        <div className="flex flex-wrap gap-6">
          <Field>
            <Label>Pacote</Label>
            <Select value={selectValue} onValueChange={(v) => setSelectValue(v ?? "")}>
              <SelectTrigger className="w-56">
                <SelectValue placeholder="Escolha um pacote" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="treino">Somente treino</SelectItem>
                <SelectItem value="treino-nutri">Treino + Nutrição</SelectItem>
                <SelectItem value="treino-psi">Treino + Psicologia</SelectItem>
                <SelectItem value="full">Full (treino+nutri+psi)</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <Label>Desabilitado</Label>
            <Select disabled>
              <SelectTrigger className="w-56">
                <SelectValue placeholder="Indisponível" />
              </SelectTrigger>
              <SelectContent />
            </Select>
          </Field>
        </div>
      </Section>

      <Section title="Checkbox & Switch" eyebrow="04">
        <Subtitle>Checkbox</Subtitle>
        <div className="flex flex-col gap-3 text-sm">
          <label className="flex items-center gap-3">
            <Checkbox
              checked={checked}
              onCheckedChange={(v) => setChecked(!!v)}
            />
            Aceito os termos de uso
          </label>
          <label className="flex items-center gap-3">
            <Checkbox defaultChecked />
            Receber resumo semanal por email
          </label>
          <label className="flex items-center gap-3 text-ink-500">
            <Checkbox disabled />
            Opção desabilitada
          </label>
          <label className="flex items-center gap-3">
            <Checkbox aria-invalid="true" />
            Com erro de validação
          </label>
        </div>

        <Subtitle>Switch</Subtitle>
        <div className="flex flex-col gap-3 text-sm">
          <label className="flex items-center gap-3">
            <Switch
              checked={switchOn}
              onCheckedChange={(v) => setSwitchOn(!!v)}
            />
            Notificações push
          </label>
          <label className="flex items-center gap-3 text-ink-500">
            <Switch disabled />
            Opção desabilitada
          </label>
          <label className="flex items-center gap-3 text-sm">
            <Switch size="sm" defaultChecked />
            Variante small
          </label>
        </div>
      </Section>

      <Section title="Badge" eyebrow="05">
        <Row>
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </Row>

        <Subtitle>Status da consultoria</Subtitle>
        <Row>
          <Badge className="bg-success/20 text-success ring-success/30 ring-1">
            <CheckCircle2 className="size-3" />
            Ativo
          </Badge>
          <Badge className="bg-warning/20 text-warning ring-warning/30 ring-1">
            <TriangleAlert className="size-3" />
            Check-in pendente
          </Badge>
          <Badge className="bg-error/20 text-error ring-error/30 ring-1">
            <XCircle className="size-3" />
            Atrasado
          </Badge>
          <Badge className="bg-info/20 text-info ring-info/30 ring-1">
            <Info className="size-3" />
            Lead novo
          </Badge>
        </Row>
      </Section>

      <Section title="Card" eyebrow="06">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Treino do dia</CardTitle>
              <CardDescription>Peito e tríceps — Semana A</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-ink-400">
                6 exercícios · ~52min · RPE alvo 8
              </p>
            </CardContent>
            <CardFooter>
              <Button>Começar treino</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Evolução de carga</CardTitle>
              <CardDescription>Supino reto · últimas 8 semanas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold text-lime-500">
                  +14%
                </span>
                <span className="text-ink-400">vs. 8 semanas atrás</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Check-in semanal</CardTitle>
              <CardDescription>Aberto até domingo 23:59</CardDescription>
            </CardHeader>
            <CardContent>
              <Progress value={progress} />
              <p className="mt-2 text-xs text-ink-500">
                {progress}% das perguntas respondidas
              </p>
            </CardContent>
            <CardFooter>
              <Button variant="outline">Continuar check-in</Button>
            </CardFooter>
          </Card>
        </div>
      </Section>

      <Section title="Tabs" eyebrow="07">
        <Tabs defaultValue="treino" className="max-w-2xl">
          <TabsList>
            <TabsTrigger value="treino">Treino</TabsTrigger>
            <TabsTrigger value="nutri">Nutrição</TabsTrigger>
            <TabsTrigger value="checkins">Check-ins</TabsTrigger>
            <TabsTrigger value="evolucao">Evolução</TabsTrigger>
          </TabsList>
          <TabsContent value="treino" className="mt-4">
            <Card size="sm">
              <CardHeader>
                <CardTitle className="text-sm">Ficha ativa</CardTitle>
                <CardDescription>
                  Microciclo A · Hipertrofia · 4 dias/semana
                </CardDescription>
              </CardHeader>
            </Card>
          </TabsContent>
          <TabsContent value="nutri" className="mt-4">
            <p className="text-sm text-ink-400">
              Plano do nutricionista parceiro, sincronizado aqui.
            </p>
          </TabsContent>
          <TabsContent value="checkins" className="mt-4">
            <p className="text-sm text-ink-400">Histórico de check-ins.</p>
          </TabsContent>
          <TabsContent value="evolucao" className="mt-4">
            <p className="text-sm text-ink-400">Gráficos de evolução.</p>
          </TabsContent>
        </Tabs>
      </Section>

      <Section title="Dialog" eyebrow="08">
        <Dialog>
          <DialogTrigger render={<Button>Abrir dialog</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Encerrar treino?</DialogTitle>
              <DialogDescription>
                Você ainda não marcou 2 exercícios. Deseja salvar o progresso
                parcial?
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="ghost">Voltar</Button>
              <Button variant="destructive">Descartar</Button>
              <Button>Salvar parcial</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Section>

      <Section title="Dropdown Menu" eyebrow="09">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="outline" size="icon" aria-label="Ações">
                <MoreHorizontal />
              </Button>
            }
          />
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>Conta</DropdownMenuLabel>
            <DropdownMenuItem>
              <User className="size-4" />
              Perfil
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="size-4" />
              Configurações
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive data-highlighted:text-destructive">
              <LogOut className="size-4" />
              Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Section>

      <Section title="Tooltip" eyebrow="10">
        <Row>
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline">Hover</Button>} />
            <TooltipContent>Tooltip de teste</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button size="icon" variant="ghost" aria-label="Info">
                  <Info />
                </Button>
              }
            />
            <TooltipContent>Informação contextual</TooltipContent>
          </Tooltip>
        </Row>
      </Section>

      <Section title="Avatar" eyebrow="11">
        <Row>
          <Avatar>
            <AvatarImage
              src="https://i.pravatar.cc/80?img=47"
              alt="Fernanda"
            />
            <AvatarFallback>FG</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback className="bg-lime-500 text-ink-900 font-display font-bold">
              PF
            </AvatarFallback>
          </Avatar>
          <Avatar className="size-12">
            <AvatarFallback className="bg-ink-700 text-ink-200">
              AB
            </AvatarFallback>
          </Avatar>
        </Row>
      </Section>

      <Section title="Progress" eyebrow="12">
        <div className="max-w-lg space-y-4">
          <div>
            <div className="mb-2 flex justify-between text-xs">
              <span className="text-ink-400">Cutting — semana 6 de 12</span>
              <span className="text-lime-500 font-medium">50%</span>
            </div>
            <Progress value={50} />
          </div>
          <div>
            <div className="mb-2 flex justify-between text-xs">
              <span className="text-ink-400">Anamnese</span>
              <span className="text-ink-300">84%</span>
            </div>
            <Progress value={84} />
          </div>
        </div>
      </Section>

      <Section title="Skeleton" eyebrow="13">
        <div className="flex items-center gap-4">
          <Skeleton className="size-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-3 w-32" />
          </div>
        </div>
      </Section>

      <Section title="Toast" eyebrow="14">
        <Row>
          <Button
            variant="outline"
            onClick={() =>
              toast.success("Treino salvo", {
                description: "Sua execução foi registrada com sucesso.",
              })
            }
          >
            Success
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error("Não foi possível salvar", {
                description: "Verifique sua conexão e tente novamente.",
              })
            }
          >
            Error
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.info("Novo check-in disponível", {
                description: "Você tem 3 dias para responder.",
              })
            }
          >
            Info
          </Button>
        </Row>
      </Section>

      <Section title="Separator" eyebrow="15">
        <div className="max-w-md">
          <div>Treino A</div>
          <Separator className="my-3" />
          <div>Treino B</div>
          <Separator className="my-3" />
          <div>Treino C</div>
        </div>
      </Section>

      <footer className="mt-20 border-t border-ink-700 pt-8 text-sm text-ink-500">
        <p>
          shadcn/ui + base-ui + Tailwind v4 — tema Prisma Fit. Primary
          automaticamente usa o verde-limão.
        </p>
      </footer>
    </main>
  );
}

function Section({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-16">
      <div className="mb-6 flex items-baseline gap-4">
        <span className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
          {eyebrow}
        </span>
        <h2 className="font-display text-2xl font-bold tracking-tight">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function Subtitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 mb-3 font-display text-xs font-medium uppercase tracking-[0.2em] text-ink-500">
      {children}
    </p>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-center gap-3">{children}</div>;
}

function Field({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-1.5">{children}</div>;
}

function Hint({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "error";
}) {
  return (
    <p
      className={`text-xs ${
        tone === "error" ? "text-error" : "text-ink-500"
      }`}
    >
      {children}
    </p>
  );
}
