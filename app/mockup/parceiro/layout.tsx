import { Bell } from "lucide-react";
import { LogoMark } from "@/components/brand/logo-mark";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ParceiroNav } from "@/components/mockup/parceiro-nav";

export default function ParceiroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 flex h-screen w-56 shrink-0 flex-col border-r border-ink-800 bg-ink-800">
        <div className="flex h-16 items-center gap-3 border-b border-ink-800 px-5">
          <LogoMark className="h-6 w-6" />
          <div>
            <div className="font-display text-sm font-bold uppercase tracking-wider leading-none">
              Prisma Fit
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-wider text-lime-500">
              Parceiro
            </div>
          </div>
        </div>
        <ParceiroNav />
        <div className="border-t border-ink-800 p-3">
          <div className="flex items-center gap-3 rounded-lg px-3 py-2">
            <Avatar className="size-8">
              <AvatarImage
                src="https://i.pravatar.cc/80?img=25"
                alt="Daniela"
              />
              <AvatarFallback>DM</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium">Dra. Daniela</div>
              <div className="truncate text-xs text-ink-500">
                Nutri · CRN 12345
              </div>
            </div>
          </div>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-ink-800 bg-ink-900/80 px-6 backdrop-blur">
          <div className="text-xs text-ink-400">
            Convênio com <span className="text-ink-200">Fernanda Graças</span> ·
            split 40%
          </div>
          <Button variant="ghost" size="icon" aria-label="Notificações">
            <Bell />
          </Button>
        </header>
        <main className="min-h-0 flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
