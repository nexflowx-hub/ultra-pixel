"use client";

import Link from "next/link";
import { CheckCircle2, AlertTriangle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

// ──────────────────────────────────────────────
// Inner component that uses useSearchParams
// (must be wrapped in Suspense boundary)
// ──────────────────────────────────────────────

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  // No session_id — something went wrong
  if (!sessionId) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="glass rounded-2xl p-8 md:p-12 max-w-md w-full text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-amber-500" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white mb-3">
            Pedido não encontrado
          </h1>
          <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
            Não foi possível identificar a tua encomenda. Isto pode acontecer se
            acederes a esta página diretamente. Por favor, tenta concluir a tua
            compra novamente.
          </p>
          <Button asChild variant="outline" className="w-full">
            <Link href="/">
              <ArrowLeft className="w-4 h-4" />
              Voltar à Store
            </Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="glass rounded-2xl p-8 md:p-12 max-w-md w-full text-center">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-[#22c55e]/10 flex items-center justify-center glow-green">
            <CheckCircle2 className="w-10 h-10 text-[#22c55e]" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">
          Obrigado pela tua encomenda!
        </h1>

        {/* Description */}
        <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
          A tua encomenda foi confirmada com sucesso. Vais receber um email de
          confirmação em breve.
        </p>

        {/* Order Reference Badge */}
        <div className="mb-8">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
            Referência do pedido
          </p>
          <Badge
            variant="outline"
            className="font-mono text-sm px-4 py-2 text-[#22c55e] border-[#22c55e]/30 bg-[#22c55e]/5"
          >
            {sessionId}
          </Badge>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <Button asChild className="w-full bg-[#22c55e] hover:bg-[#22c55e]/90 text-white">
            <Link href="/">
              <ArrowLeft className="w-4 h-4" />
              Voltar à Store
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}

// ──────────────────────────────────────────────
// Page with Suspense boundary (required for useSearchParams)
// ──────────────────────────────────────────────

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center">
          <div className="glass rounded-2xl p-12 max-w-md w-full text-center">
            <div className="w-20 h-20 rounded-full bg-[#22c55e]/10 mx-auto mb-6 animate-pulse" />
            <div className="h-8 bg-muted rounded-lg w-3/4 mx-auto mb-3 animate-pulse" />
            <div className="h-4 bg-muted rounded-lg w-full mb-2 animate-pulse" />
            <div className="h-4 bg-muted rounded-lg w-2/3 mx-auto animate-pulse" />
          </div>
        </main>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
