"use client";

import { useState } from "react";
import { ArrowRight, Loader2, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function LeadForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 900));
    setStatus("sent");
    toast.success("Obrigada! Respondo em até 24h úteis.", {
      description: `Mensagem de ${email} recebida.`,
    });
    setEmail("");
    setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="seu@email.com"
        disabled={status !== "idle"}
        className="h-11 w-full rounded-lg border border-ink-700 bg-ink-900 px-4 text-sm outline-none placeholder:text-ink-500 focus:border-lime-500 focus:ring-2 focus:ring-lime-500/30 disabled:opacity-60"
      />
      <Button
        type="submit"
        size="lg"
        disabled={status !== "idle"}
        className="shrink-0"
      >
        {status === "loading" ? (
          <>
            <Loader2 data-icon="inline-start" className="animate-spin" />
            Enviando
          </>
        ) : status === "sent" ? (
          <>
            <Check data-icon="inline-start" />
            Enviado
          </>
        ) : (
          <>
            Enviar
            <ArrowRight data-icon="inline-end" />
          </>
        )}
      </Button>
    </form>
  );
}
