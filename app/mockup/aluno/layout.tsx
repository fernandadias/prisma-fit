import { LogoMark } from "@/components/brand/logo-mark";
import { AlunoTabs } from "@/components/mockup/aluno-tabs";

export default function AlunoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-start justify-center bg-ink-950 py-6">
      <div className="relative flex h-[860px] w-full max-w-sm flex-col overflow-hidden rounded-[2rem] border border-ink-800 bg-ink-900 shadow-2xl">
        <div className="absolute inset-x-0 top-0 z-10 flex justify-center">
          <div className="mt-2 h-6 w-32 rounded-full bg-ink-950" />
        </div>
        <header className="flex items-center justify-between px-5 pb-3 pt-10">
          <div className="flex items-center gap-2">
            <LogoMark className="size-6" />
            <span className="font-display text-sm font-bold uppercase tracking-wider">
              Prisma Fit
            </span>
          </div>
          <div className="size-8 rounded-full bg-ink-800 ring-2 ring-lime-500/20" />
        </header>
        <main className="flex-1 overflow-y-auto px-5 pb-24">{children}</main>
        <nav className="absolute inset-x-0 bottom-0 z-10 border-t border-ink-800 bg-ink-900/90 backdrop-blur">
          <AlunoTabs />
        </nav>
      </div>
    </div>
  );
}
