import Link from "next/link";
import { Logo } from "@/components/brand/logo";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-20">
      <div className="flex flex-col items-center gap-10 text-center">
        <Logo />
        <div className="space-y-4 max-w-xl">
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-lime-500">
            Em construção
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
            Treine com método.
            <br />
            Evolua com clareza.
          </h1>
          <p className="text-ink-400 text-lg leading-relaxed">
            Consultoria online de musculação e fisiculturismo — treino,
            nutrição e mente em uma só plataforma.
          </p>
        </div>
        <Link
          href="/design-system"
          className="inline-flex items-center gap-2 rounded-full bg-lime-500 px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-ink-900 transition-colors hover:bg-lime-400"
        >
          Ver Design System
          <span aria-hidden>→</span>
        </Link>
      </div>
    </main>
  );
}
