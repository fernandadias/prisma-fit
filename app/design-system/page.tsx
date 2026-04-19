import { Logo } from "@/components/brand/logo";
import { LogoMark } from "@/components/brand/logo-mark";

type ColorToken = {
  name: string;
  token: string;
  hex: string;
  className: string;
  textClass?: string;
};

const inkScale: ColorToken[] = [
  { name: "ink/900", token: "--color-ink-900", hex: "#0A0A0A", className: "bg-ink-900", textClass: "text-ink-50" },
  { name: "ink/800", token: "--color-ink-800", hex: "#171717", className: "bg-ink-800", textClass: "text-ink-50" },
  { name: "ink/700", token: "--color-ink-700", hex: "#262626", className: "bg-ink-700", textClass: "text-ink-50" },
  { name: "ink/600", token: "--color-ink-600", hex: "#404040", className: "bg-ink-600", textClass: "text-ink-50" },
  { name: "ink/500", token: "--color-ink-500", hex: "#737373", className: "bg-ink-500", textClass: "text-ink-50" },
  { name: "ink/400", token: "--color-ink-400", hex: "#A3A3A3", className: "bg-ink-400", textClass: "text-ink-900" },
  { name: "ink/300", token: "--color-ink-300", hex: "#D4D4D4", className: "bg-ink-300", textClass: "text-ink-900" },
  { name: "ink/200", token: "--color-ink-200", hex: "#E5E5E5", className: "bg-ink-200", textClass: "text-ink-900" },
  { name: "ink/100", token: "--color-ink-100", hex: "#F5F5F5", className: "bg-ink-100", textClass: "text-ink-900" },
  { name: "ink/50",  token: "--color-ink-50",  hex: "#FAFAFA", className: "bg-ink-50",  textClass: "text-ink-900" },
];

const limeScale: ColorToken[] = [
  { name: "lime/400", token: "--color-lime-400", hex: "#DAFF4D", className: "bg-lime-400", textClass: "text-ink-900" },
  { name: "lime/500", token: "--color-lime-500", hex: "#CCFF00", className: "bg-lime-500", textClass: "text-ink-900" },
  { name: "lime/600", token: "--color-lime-600", hex: "#A3CC00", className: "bg-lime-600", textClass: "text-ink-900" },
];

const semanticScale: ColorToken[] = [
  { name: "success", token: "--color-success", hex: "#10B981", className: "bg-success", textClass: "text-ink-900" },
  { name: "warning", token: "--color-warning", hex: "#F59E0B", className: "bg-warning", textClass: "text-ink-900" },
  { name: "error",   token: "--color-error",   hex: "#EF4444", className: "bg-error",   textClass: "text-ink-50" },
  { name: "info",    token: "--color-info",    hex: "#3B82F6", className: "bg-info",    textClass: "text-ink-50" },
];

const radiiScale = [
  { name: "xs",   value: "4px",  className: "rounded-xs" },
  { name: "sm",   value: "6px",  className: "rounded-sm" },
  { name: "md",   value: "8px",  className: "rounded-md" },
  { name: "lg",   value: "12px", className: "rounded-lg" },
  { name: "xl",   value: "16px", className: "rounded-xl" },
  { name: "2xl",  value: "24px", className: "rounded-2xl" },
  { name: "full", value: "9999px", className: "rounded-full" },
];

export default function DesignSystemPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
      <header className="mb-16 flex flex-col gap-6 border-b border-ink-700 pb-10">
        <Logo />
        <div>
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
            Design System
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Brand Foundation
          </h1>
          <p className="mt-4 max-w-2xl text-ink-400">
            Fundação visual do Prisma Fit — tokens, logo, tipografia e escalas.
            Esta página é source of truth visual; qualquer mudança aqui reflete
            em todo o produto.
          </p>
        </div>
      </header>

      <Section title="Logo" eyebrow="01">
        <div className="grid gap-6 sm:grid-cols-2">
          <Showcase label="Sobre preto (primária)" variant="dark">
            <Logo />
          </Showcase>
          <Showcase label="Sobre branco" variant="light">
            <Logo />
          </Showcase>
          <Showcase label="Símbolo — app icon" variant="dark">
            <LogoMark className="h-16 w-16" />
          </Showcase>
          <Showcase label="Símbolo sobre verde" variant="lime">
            <LogoMark className="h-16 w-16 text-ink-900" variant="mono" />
          </Showcase>
        </div>
      </Section>

      <Section title="Tipografia" eyebrow="02">
        <div className="space-y-10">
          <div>
            <TokenLabel>Display — Space Grotesk</TokenLabel>
            <div className="mt-4 space-y-3">
              <p className="font-display text-6xl font-bold tracking-tight">
                Treine com método.
              </p>
              <p className="font-display text-4xl font-semibold tracking-tight">
                Evolua com clareza.
              </p>
              <p className="font-display text-2xl font-medium">
                Três pilares. Um protocolo.
              </p>
            </div>
          </div>
          <div>
            <TokenLabel>Sans — Inter</TokenLabel>
            <div className="mt-4 space-y-3 max-w-2xl">
              <p className="text-lg leading-relaxed text-ink-300">
                Inter é a fonte do corpo e da UI. Lida impecavelmente bem em
                qualquer tamanho e resolução — padrão de SaaS premium.
              </p>
              <p className="text-base leading-relaxed text-ink-400">
                Texto regular 16px / leading 1.625. Hierarquia limpa, sem
                ornamento. A personalidade mora no display + na cor signature.
              </p>
              <p className="text-sm leading-relaxed text-ink-500">
                Small 14px / leading 1.625. Usado em labels, metadata e
                descrições secundárias.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Cores — Ink" eyebrow="03">
        <ColorGrid tokens={inkScale} />
      </Section>

      <Section title="Cores — Lime (signature)" eyebrow="04">
        <ColorGrid tokens={limeScale} />
        <p className="mt-4 max-w-2xl text-sm text-ink-400">
          Verde-limão (<code className="text-lime-500">#CCFF00</code>) marca
          apenas o que é crítico: CTAs, treino do dia, status ativo, métricas em
          destaque. Nunca como cor de fundo de blocos grandes.
        </p>
      </Section>

      <Section title="Cores — Semânticas" eyebrow="05">
        <ColorGrid tokens={semanticScale} />
      </Section>

      <Section title="Border Radius" eyebrow="06">
        <div className="flex flex-wrap gap-6">
          {radiiScale.map((r) => (
            <div key={r.name} className="flex flex-col items-center gap-2">
              <div
                className={`h-20 w-20 border border-ink-700 bg-ink-800 ${r.className}`}
              />
              <div className="text-center text-xs">
                <div className="font-display font-medium uppercase tracking-wider text-ink-300">
                  {r.name}
                </div>
                <div className="text-ink-500">{r.value}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <footer className="mt-20 border-t border-ink-700 pt-8 text-sm text-ink-500">
        <p>
          Prisma Fit — Brand Foundation v0.1 · Source of truth: código (este
          arquivo + globals.css + componentes <code>brand/*</code>).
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

function TokenLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-ink-500">
      {children}
    </p>
  );
}

function Showcase({
  label,
  variant,
  children,
}: {
  label: string;
  variant: "dark" | "light" | "lime";
  children: React.ReactNode;
}) {
  const bg =
    variant === "dark"
      ? "bg-ink-900 border-ink-700"
      : variant === "light"
      ? "bg-ink-50 text-ink-900"
      : "bg-lime-500 text-ink-900";
  return (
    <div className={`flex flex-col gap-3 rounded-lg border p-8 ${bg}`}>
      <div className="flex min-h-[96px] items-center justify-center">
        {children}
      </div>
      <p className="text-center text-xs uppercase tracking-wider opacity-60">
        {label}
      </p>
    </div>
  );
}

function ColorGrid({ tokens }: { tokens: ColorToken[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
      {tokens.map((t) => (
        <div
          key={t.name}
          className={`flex h-28 flex-col justify-between rounded-lg border border-ink-700 p-3 ${t.className} ${t.textClass ?? ""}`}
        >
          <div className="font-display text-xs font-medium uppercase tracking-wider">
            {t.name}
          </div>
          <div className="space-y-0.5 text-[10px] font-medium opacity-80">
            <div className="font-mono">{t.hex}</div>
            <div className="font-mono">{t.token}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
