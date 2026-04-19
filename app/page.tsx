import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { LogoMark } from "@/components/brand/logo-mark";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { LeadForm } from "@/components/site/lead-form";

export default function Home() {
  return (
    <div className="flex flex-col">
      <SiteHeader />
      <Hero />
      <Metodo />
      <Diferencial />
      <Pacotes />
      <ComoFunciona />
      <Faq />
      <Cta />
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-800 bg-ink-900/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-10">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-ink-300 md:flex">
          <a href="#metodo" className="hover:text-ink-50">
            Método
          </a>
          <a href="#pacotes" className="hover:text-ink-50">
            Pacotes
          </a>
          <a href="#como" className="hover:text-ink-50">
            Como funciona
          </a>
          <a href="#faq" className="hover:text-ink-50">
            FAQ
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/mockup/aluno"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            Entrar como aluno
          </Link>
          <a href="#cta" className={buttonVariants({ size: "sm" })}>
            Quero começar
            <ArrowRight data-icon="inline-end" />
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink-800">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_0%,rgba(204,255,0,0.15)_0%,transparent_70%)]" />
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
        <div className="flex flex-col items-start gap-6">
          <Badge className="bg-lime-500/10 text-lime-500 ring-1 ring-lime-500/30">
            <Sparkles className="size-3" />
            Consultoria online · Método Prisma
          </Badge>
          <h1 className="max-w-3xl font-display text-2xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            Consultoria esportiva para quem quer transformar a mente e o corpo <span className="text-lime-500">de verdade</span>.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-300 sm:text-xl">
            Te damos o caminho exato para conquistar confiança, secar a gordura e chegar no corpo que você deseja — mesmo com a rotina corrida
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a href="#cta" className={buttonVariants({ size: "lg" })}>
              Começar agora
              <ArrowRight data-icon="inline-end" />
            </a>
            <a
              href="#metodo"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Conhecer o método
            </a>
          </div>
          {/* <div className="mt-10 grid w-full grid-cols-2 gap-6 border-t border-ink-800 pt-10 sm:grid-cols-4">
            <Stat label="Pessoas no método" value="50+" />
            <Stat label="Anos de método aplicado" value="6" />
            <Stat label="Resultados documentados" value="100+" />
            <Stat label="Taxa de retenção" value="94%" />
          </div> */}
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-3xl font-bold text-lime-500">
        {value}
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-ink-500">
        {label}
      </div>
    </div>
  );
}

function Metodo() {
  const pilares = [
    {
      n: "01",
      titulo: "Treino",
      desc: "Treino construído com base na sua realidade. Seja para quem vai a academia, treina em casa, no parque ou onde se sentir melhor. Vamos trabalhar juntos acompanhando seus resultados quinzenalmente.",
    },
    {
      n: "02",
      titulo: "Nutrição",
      desc: "Seu plano alimentar é totalmente customizado para a sua realidade e seus objetivos. Periodizamos sua dieta, suplementação e acompanhamento da sua aderência.",
    },
    {
      n: "03",
      titulo: "Mente",
      desc: "Sono, ansiedade do dia a dia, relação com comida, constância. Você tem acompanhamento psicológico para te acompanhar no seu processo de transformação.",
    },
  ];

  return (
    <section id="metodo" className="border-b border-ink-800">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <div className="mb-12 max-w-2xl">
          <Eyebrow>O Método Prisma</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            A gente olha você por inteiro.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-300">
            O Método Prisma é nossa forma de avaliar cada pessoa de forma única.
            Seu histórico, rotina, metabolismo e objetivos passam por um prisma de análise para montarmos um plano estratégico totalmente personalizado. 
            <br />
            <br />
            Olhamos você por três partes desse Prisma:
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {pilares.map((p) => (
            <Card key={p.n}>
              <CardContent>
                <div className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
                  {p.n}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">
                  {p.titulo}
                </h3>
                <p className="mt-3 text-ink-400">{p.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Diferencial() {
  const items = [
    "Ajustes na sua rotina real — trabalho, filhos, viagem, academia lotada, dia ruim",
    "App do aluno instalável no celular, sem baixar nada da App Store",
    "Prescrição de treino com microciclos e progressão — não só 'ABCD'",
    "Check-ins recorrentes que reaproveitam sua anamnese, mostrando evolução real",
    "Histórico completo de cargas, medidas, fotos, sono, estresse e dor — gráficos, não planilha",
    "Comunicação no app. Sem grupo de WhatsApp, sem mensagem perdida",
  ];

  return (
    <section className="border-b border-ink-800 bg-ink-950">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <div className="mb-12 max-w-2xl">
          <Eyebrow>Diferencial</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Feito para quem quer resultado,
            <br />
            não improviso.
          </h2>
        </div>
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map((text) => (
            <li key={text} className="flex items-start gap-3 text-ink-200">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-lime-500" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Pacotes() {
  const pacotes = [
    {
      nome: "Treino",
      desc: "Prescrição, execução guiada e check-ins.",
      preco: "R$ 250",
      sub: "/mês",
      inclui: ["Ficha periodizada", "App do aluno", "Check-in quinzenal", "Ajustes mensais"],
      destaque: false,
    },
    {
      nome: "Treino + Nutrição",
      desc: "Prescrição de treinos e dieta.",
      preco: "R$ 600",
      sub: "/mês",
      inclui: [
        "Tudo do plano Treino",
        "Plano alimentar integrado",
        "Ajustes de macros mensais",
        "Consulta inicial 60min",
      ],
      destaque: true,
    },
    {
      nome: "Full",
      desc: "Treino + Nutrição + Psicologia Esportiva.",
      preco: "R$ 950",
      sub: "/mês",
      inclui: [
        "Tudo do plano Treino + Nutri",
        "Sessões quinzenais com psicóloga",
        "Consulta mensal de 60min",
        "Ajustes quinzenais do plano",
      ],
      destaque: false,
    },
  ];

  return (
    <section id="pacotes" className="border-b border-ink-800">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <div className="mb-12 max-w-2xl">
          <Eyebrow>Pacotes</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Invista em você.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-300">
            Veja o plano que mais se adequa aos seus objetivos e realidade.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {pacotes.map((p) => (
            <Card
              key={p.nome}
              className={
                p.destaque
                  ? "ring-2 ring-lime-500 [--card:var(--color-ink-900)]"
                  : ""
              }
            >
              <CardContent className="flex flex-col gap-5 p-6">
                {p.destaque && (
                  <Badge className="w-fit bg-lime-500 text-ink-900">
                    Mais escolhido
                  </Badge>
                )}
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {p.nome}
                  </h3>
                  <p className="mt-2 text-sm text-ink-400">{p.desc}</p>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold">
                    {p.preco}
                  </span>
                  <span className="text-ink-500">{p.sub}</span>
                </div>
                <ul className="space-y-2 text-sm text-ink-300">
                  {p.inclui.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-lime-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant={p.destaque ? "default" : "outline"}>
                  Quero este plano
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComoFunciona() {
  const passos = [
    {
      n: "01",
      titulo: "Preenche a anamnese",
      desc: "Histórico, lesões, rotina, objetivos. Base do seu protocolo.",
    },
    {
      n: "02",
      titulo: "Recebe o protocolo",
      desc: "Em até 5 dias você tem ficha e (se aplicável) plano alimentar.",
    },
    {
      n: "03",
      titulo: "Treina e registra",
      desc: "Execução no celular. Carga, reps, RPE. Tudo fica no seu histórico.",
    },
    {
      n: "04",
      titulo: "Check-in e ajuste",
      desc: "Cada 15 dias. Eu leio os dados, ajusto carga, volume e dieta.",
    },
  ];
  return (
    <section id="como" className="border-b border-ink-800 bg-ink-950">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <div className="mb-12 max-w-2xl">
          <Eyebrow>Como funciona</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Quatro passos do dia 1 ao resultado.
          </h2>
        </div>
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {passos.map((passo) => (
            <li
              key={passo.n}
              className="flex flex-col gap-3 rounded-xl border border-ink-800 p-6"
            >
              <span className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
                {passo.n}
              </span>
              <h3 className="font-display text-xl font-bold tracking-tight">
                {passo.titulo}
              </h3>
              <p className="text-sm text-ink-400">{passo.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  const qas = [
    {
      q: "Sou iniciante, posso treinar com você?",
      a: "Pode. O método é para qualquer pessoa a partir de 18 anos — iniciante ou avançado, homem ou mulher, querendo mudança corporal, reduzir dor ou ganhar qualidade de vida. O protocolo muda, a exigência de método não.",
    },
    {
      q: "E se eu não quiser nutricionista ou psicóloga?",
      a: "O plano base é só treino. Você pode adicionar os outros serviços a qualquer momento, sem quebrar contrato.",
    },
    {
      q: "Os parceiros são escolhidos por mim?",
      a: "Você pode usar os meus parceiros (criteriosamente selecionados) ou indicar o seu profissional de confiança — neste caso o plano é só treino.",
    },
    {
      q: "Posso pausar a consultoria?",
      a: "Sim. Você pode pausar por até 60 dias/ano sem custo, mediante aviso prévio de 7 dias.",
    },
    {
      q: "Como é a cobrança?",
      a: "Mensalidade recorrente via Pix ou cartão. Você recebe a nota e pode cancelar quando quiser, respeitando o aviso prévio.",
    },
    {
      q: "Tem garantia?",
      a: "7 dias para testar sem compromisso. Se não rolar química com o método, devolvo 100% sem perguntas.",
    },
  ];

  return (
    <section id="faq" className="border-b border-ink-800">
      <div className="mx-auto max-w-4xl px-6 py-24 sm:px-10">
        <div className="mb-12">
          <Eyebrow>Perguntas frequentes</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Antes de você me perguntar.
          </h2>
        </div>
        <dl className="divide-y divide-ink-800">
          {qas.map((qa) => (
            <div key={qa.q} className="py-6">
              <dt className="font-display text-lg font-semibold">{qa.q}</dt>
              <dd className="mt-2 text-ink-400">{qa.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section id="cta" className="border-b border-ink-800">
      <div className="mx-auto max-w-4xl px-6 py-24 text-center sm:px-10">
        <Eyebrow>Hora de entrar</Eyebrow>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Vamos mapear o seu próximo ciclo?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-300">
          Me manda uma mensagem com o seu objetivo e eu te respondo em até 24h
          úteis com o pacote recomendado.
        </p>
        <LeadForm />
        <p className="mt-4 text-xs text-ink-500">
          Ao enviar, você concorda com a nossa política de privacidade.
        </p>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-10">
      <div className="flex flex-col items-start justify-between gap-6 border-t border-ink-800 pt-10 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <LogoMark className="h-6 w-6" />
          <div className="text-sm text-ink-500">
            © {new Date().getFullYear()} Prisma Fit — Fernanda Graças
          </div>
        </div>
        <div className="flex items-center gap-6 text-sm text-ink-400">
          <Link href="/design-system">Design System</Link>
          <Link href="/mockup/casos-de-uso">Casos de uso</Link>
          <a href="#">Instagram</a>
          <a href="#">Política</a>
          <a href="#">Contato</a>
        </div>
      </div>
    </footer>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
      {children}
    </span>
  );
}
