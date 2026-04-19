import { Search, Bell, Settings } from "lucide-react";
import { LogoMark } from "@/components/brand/logo-mark";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CrmNav } from "@/components/mockup/crm-nav";

export default function CrmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col border-r border-ink-800 bg-ink-800">
        <div className="flex h-16 items-center gap-3 border-b border-ink-800 px-5">
          <LogoMark className="h-7 w-7" />
          <div>
            <div className="font-display text-sm font-bold leading-none tracking-wider uppercase">
              Prisma Fit
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-wider text-ink-500">
              CRM
            </div>
          </div>
        </div>
        <CrmNav />
        <div className="border-t border-ink-800 p-3">
          <div className="flex items-center gap-3 rounded-lg px-3 py-2">
            <Avatar className="size-8">
              <AvatarImage src="https://i.pravatar.cc/80?img=47" alt="Fernanda" />
              <AvatarFallback>FG</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium">Fernanda G.</div>
              <div className="truncate text-xs text-ink-500">
                Treinadora · Owner
              </div>
            </div>
          </div>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-ink-800 bg-ink-900/80 px-6 backdrop-blur">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-500" />
            <Input
              placeholder="Buscar aluna, exercício, ficha…"
              className="h-9 pl-9"
            />
          </div>
          <Button variant="ghost" size="icon" aria-label="Notificações">
            <Bell />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Configurações">
            <Settings />
          </Button>
        </header>
        <main className="min-h-0 flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
