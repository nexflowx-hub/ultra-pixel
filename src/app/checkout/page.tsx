"use client";

import { useState, useEffect, useCallback, useRef, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  CreditCard,
  Smartphone,
  Building2,
  QrCode,
  Loader2,
  CheckCircle2,
  Copy,
  Check,
  Shield,
  Truck,
  Clock,
  X,
  AlertCircle,
  ChevronRight,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useCartStore, type CartItem } from "@/store/cart";

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────

type PaymentMethod = "mb_way" | "multibanco" | "card" | "pix";

interface PaymentResult {
  success: boolean;
  payment_method: PaymentMethod;
  data: Record<string, unknown>;
  error?: string;
  code?: number;
}

interface MultibancoAction {
  entity: string;
  reference: string;
  amount: number;
}

interface PixAction {
  qr_code_url: string;
  copy_and_paste_code: string;
}

interface CardIntent {
  client_secret: string;
  id: string;
}

// ──────────────────────────────────────────────
// Payment Method Config
// ──────────────────────────────────────────────

const paymentMethods: {
  id: PaymentMethod;
  label: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
  activeColor: string;
  fields: ("phone" | "email")[];
  currency: string;
}[] = [
  {
    id: "mb_way",
    label: "MB WAY",
    subtitle: "Pagamento instantâneo por telemóvel",
    icon: <Smartphone className="w-5 h-5" />,
    color: "text-red-400",
    activeColor: "border-red-500/40 bg-red-500/[0.06]",
    fields: ["phone"],
    currency: "EUR",
  },
  {
    id: "multibanco",
    label: "Multibanco",
    subtitle: "Pagamento ATM em qualquer multibanco",
    icon: <Building2 className="w-5 h-5" />,
    color: "text-blue-400",
    activeColor: "border-blue-500/40 bg-blue-500/[0.06]",
    fields: ["email"],
    currency: "EUR",
  },
  {
    id: "card",
    label: "Cartão",
    subtitle: "Visa, Mastercard, Maestro",
    icon: <CreditCard className="w-5 h-5" />,
    color: "text-purple-400",
    activeColor: "border-purple-500/40 bg-purple-500/[0.06]",
    fields: ["email"],
    currency: "EUR",
  },
  {
    id: "pix",
    label: "PIX",
    subtitle: "Pagamento instantâneo (Brasil)",
    icon: <QrCode className="w-5 h-5" />,
    color: "text-green-400",
    activeColor: "border-green-500/40 bg-green-500/[0.06]",
    fields: ["email"],
    currency: "BRL",
  },
];

// ──────────────────────────────────────────────
// Animation variants
// ──────────────────────────────────────────────

const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
};

// ──────────────────────────────────────────────
// Format helpers
// ──────────────────────────────────────────────

function formatEur(cents: number): string {
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

function formatBrl(cents: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

// Approximate EUR → BRL conversion (for display only)
const EUR_TO_BRL = 6.2;

// ──────────────────────────────────────────────
// Main Checkout Page
// ──────────────────────────────────────────────

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    removeItem,
    updateQuantity,
    getSubtotal,
    clearCart,
  } = useCartStore();

  // ── State ──
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("mb_way");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<PaymentResult | null>(null);
  const [copied, setCopied] = useState(false);
  const cardMountRef = useRef<HTMLDivElement>(null);
  const hasMountedCard = useRef(false);

  const subtotalCents = Math.round(getSubtotal() * 100);
  const shippingCents = subtotalCents >= 5000 ? 0 : 399; // free above €50
  const totalCents = subtotalCents + shippingCents;
  const isEmpty = items.length === 0;

  const activeMethodConfig = paymentMethods.find((m) => m.id === selectedMethod)!;
  const isBrl = selectedMethod === "pix";
  const displayTotal = isBrl
    ? formatBrl(Math.round(totalCents * EUR_TO_BRL))
    : formatEur(totalCents);

  // ── Redirect if cart is empty ──
  useEffect(() => {
    if (items.length === 0 && !result) {
      // Small delay to avoid flash on first render
      const t = setTimeout(() => router.push("/"), 1500);
      return () => clearTimeout(t);
    }
  }, [items.length, result, router]);

  // ── Mount Card SDK when we get a client_secret ──
  useEffect(() => {
    if (
      selectedMethod === "card" &&
      result?.success &&
      result.data &&
      !hasMountedCard.current &&
      cardMountRef.current
    ) {
      const cardData = result.data as unknown as CardIntent;
      if (cardData.client_secret && cardMountRef.current) {
        hasMountedCard.current = true;
        // Initialize the XPay SDK (assumed loaded via script tag)
        // @ts-expect-error XPay is loaded externally
        if (typeof XPay !== "undefined") {
          // @ts-expect-error XPay SDK initialization
          XPay({
            publicKey: process.env.NEXT_PUBLIC_XPAYMENTS_PUBLIC_KEY,
            clientSecret: cardData.client_secret,
            element: cardMountRef.current,
            locale: "pt",
          });
        } else {
          // Fallback: show a placeholder iframe
          cardMountRef.current.innerHTML = `
            <div class="p-6 text-center text-zinc-400 text-sm border border-dashed border-white/10 rounded-xl">
              <CreditCard class="w-8 h-8 mx-auto mb-2 text-purple-400" />
              <p>SDK XPay não carregado.</p>
              <p class="text-xs text-zinc-600 mt-1">client_secret: ${cardData.client_secret.substring(0, 20)}...</p>
            </div>
          `;
        }
      }
    }
  }, [selectedMethod, result]);

  // ── Submit handler ──
  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      if (isEmpty || isProcessing) return;

      // Validate required fields
      if (selectedMethod === "mb_way" && !phone.trim()) {
        toast.error("Insira o número de telemóvel para MB WAY.");
        return;
      }
      if (
        (selectedMethod === "multibanco" || selectedMethod === "card" || selectedMethod === "pix") &&
        !email.trim()
      ) {
        toast.error("Insira o email para continuar.");
        return;
      }

      setIsProcessing(true);
      setResult(null);
      hasMountedCard.current = false;

      try {
        const payload = {
          amount: totalCents,
          currency: activeMethodConfig.currency,
          paymentMethod: selectedMethod,
          customer: {
            ...(name.trim() ? { name: name.trim() } : {}),
            ...(phone.trim() ? { phone: phone.trim() } : {}),
            ...(email.trim() ? { email: email.trim() } : {}),
          },
          metadata: {
            store: "ultrapixel",
            items: items.map((i) => `${i.name} x${i.quantity}`).join(", "),
          },
          ...(selectedMethod === "card"
            ? { returnUrl: `${window.location.origin}/order/success` }
            : {}),
        };

        const res = await fetch("/api/checkout/xpayments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data: PaymentResult = await res.json();

        if (!res.ok || data.error) {
          toast.error(data.error || "Ocorreu um erro ao processar o pagamento.");
          setIsProcessing(false);
          return;
        }

        setResult(data);

        // Handle success based on method
        if (selectedMethod === "mb_way") {
          toast.success("Notificação enviada! Confirme o pagamento na sua app MB WAY.", {
            duration: 8000,
          });
          clearCart();
        } else if (selectedMethod === "multibanco" || selectedMethod === "pix") {
          clearCart();
        }
        // Card: show the iframe, user completes on the SDK
      } catch (err) {
        console.error("Checkout error:", err);
        toast.error("Erro de ligação. Verifique a sua internet e tente novamente.");
      } finally {
        setIsProcessing(false);
      }
    },
    [
      isEmpty,
      isProcessing,
      selectedMethod,
      phone,
      email,
      name,
      totalCents,
      activeMethodConfig.currency,
      items,
      clearCart,
    ]
  );

  // ── Copy to clipboard ──
  const handleCopy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success("Código copiado!");
      setTimeout(() => setCopied(false), 3000);
    } catch {
      toast.error("Não foi possível copiar.");
    }
  }, []);

  // ── Derived result data ──
  const multibancoData = result?.success && selectedMethod === "multibanco"
    ? (result.data as unknown as { action: MultibancoAction }).action
    : null;

  const pixData = result?.success && selectedMethod === "pix"
    ? (result.data as unknown as { action: PixAction }).action
    : null;

  const cardData = result?.success && selectedMethod === "card"
    ? (result.data as unknown as CardIntent)
    : null;

  // ──────────────────────────────────────────────
  // RENDER
  // ──────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-10">
        {/* ── Header ── */}
        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/"
            className="w-10 h-10 rounded-xl glass flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all min-h-[44px] min-w-[44px]"
            aria-label="Voltar à loja"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl md:text-2xl font-bold">Checkout</h1>
            <p className="text-xs text-zinc-500 font-mono">
              {items.length} {items.length === 1 ? "artigo" : "artigos"} no carrinho
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* ══════════════════════════════════════
              LEFT: Payment Form
              ══════════════════════════════════════ */}
          <div className="lg:col-span-3 space-y-6">
            <AnimatePresence mode="wait">
              {/* ── State: Show Payment Form ── */}
              {!result && (
                <motion.div
                  key="form"
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* ── Customer Info ── */}
                    <section className="glass rounded-2xl p-5 md:p-6 border border-white/[0.06]">
                      <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-[10px] font-mono text-purple-400">
                          1
                        </span>
                        Dados do Cliente
                      </h2>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="checkout-name" className="text-zinc-400 text-xs">
                            Nome completo <span className="text-zinc-600">(opcional)</span>
                          </Label>
                          <Input
                            id="checkout-name"
                            type="text"
                            placeholder="O seu nome"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-zinc-600 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 h-12"
                          />
                        </div>
                      </div>
                    </section>

                    {/* ── Payment Method Selection ── */}
                    <section className="glass rounded-2xl p-5 md:p-6 border border-white/[0.06]">
                      <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-[10px] font-mono text-purple-400">
                          2
                        </span>
                        Método de Pagamento
                      </h2>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {paymentMethods.map((method) => {
                          const isActive = selectedMethod === method.id;
                          return (
                            <button
                              key={method.id}
                              type="button"
                              onClick={() => {
                                setSelectedMethod(method.id);
                                setResult(null);
                                hasMountedCard.current = false;
                              }}
                              className={`
                                flex items-center gap-3 p-4 rounded-xl border text-left transition-all duration-200
                                min-h-[44px]
                                ${
                                  isActive
                                    ? `${method.activeColor} border-opacity-100`
                                    : "border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12]"
                                }
                              `}
                              aria-pressed={isActive}
                            >
                              <div
                                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                  isActive ? "bg-white/10" : "bg-white/[0.04]"
                                } ${method.color}`}
                              >
                                {method.icon}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className={`text-sm font-semibold ${isActive ? "text-white" : "text-zinc-300"}`}>
                                  {method.label}
                                </p>
                                <p className="text-[11px] text-zinc-500 truncate">{method.subtitle}</p>
                              </div>
                              {isActive && (
                                <CheckCircle2 className={`w-5 h-5 ${method.color} flex-shrink-0`} />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </section>

                    {/* ── Method-specific Fields ── */}
                    <section className="glass rounded-2xl p-5 md:p-6 border border-white/[0.06]">
                      <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-[10px] font-mono text-purple-400">
                          3
                        </span>
                        Detalhes do Pagamento
                      </h2>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={selectedMethod}
                          variants={fadeIn}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className="space-y-4"
                        >
                          {/* Phone field (MB WAY) */}
                          {selectedMethod === "mb_way" && (
                            <div className="space-y-2">
                              <Label htmlFor="checkout-phone" className="text-zinc-400 text-xs">
                                Número de Telemóvel <span className="text-red-400">*</span>
                              </Label>
                              <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-zinc-500">
                                  +351
                                </span>
                                <Input
                                  id="checkout-phone"
                                  type="tel"
                                  placeholder="911 111 112"
                                  required
                                  value={phone}
                                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 9))}
                                  className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-zinc-600 focus-visible:border-red-500/50 focus-visible:ring-red-500/20 h-12 pl-14"
                                />
                              </div>
                              <p className="text-[11px] text-zinc-600">
                                Vai receber uma notificação na sua app MB WAY para confirmar o pagamento.
                              </p>
                            </div>
                          )}

                          {/* Email field (Multibanco, Card, PIX) */}
                          {(selectedMethod === "multibanco" || selectedMethod === "card" || selectedMethod === "pix") && (
                            <div className="space-y-2">
                              <Label htmlFor="checkout-email" className="text-zinc-400 text-xs">
                                Email <span className="text-red-400">*</span>
                              </Label>
                              <Input
                                id="checkout-email"
                                type="email"
                                placeholder="o.seu@email.com"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-zinc-600 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 h-12"
                              />
                              {selectedMethod === "multibanco" && (
                                <p className="text-[11px] text-zinc-600">
                                  Vai receber os dados de pagamento (Entidade, Referência) após submeter.
                                </p>
                              )}
                              {selectedMethod === "card" && (
                                <p className="text-[11px] text-zinc-600">
                                  O formulário seguro do cartão será carregado após submeter.
                                </p>
                              )}
                              {selectedMethod === "pix" && (
                                <p className="text-[11px] text-zinc-600">
                                  Vai receber o QR Code e código PIX após submeter.
                                </p>
                              )}
                            </div>
                          )}

                          {/* PIX currency notice */}
                          {selectedMethod === "pix" && (
                            <div className="rounded-xl bg-green-500/[0.06] border border-green-500/20 p-4">
                              <div className="flex items-start gap-2">
                                <QrCode className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                <div>
                                  <p className="text-sm text-green-400 font-medium">Pagamento em BRL (Real Brasileiro)</p>
                                  <p className="text-xs text-zinc-400 mt-1">
                                    O valor será convertido automaticamente. Total aproximado:{" "}
                                    <strong className="text-white">{displayTotal}</strong>
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </section>

                    {/* ── Submit Button ── */}
                    <Button
                      type="submit"
                      disabled={isProcessing || isEmpty}
                      className="w-full h-14 rounded-xl text-sm font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          A processar pagamento...
                        </>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          Pagar {displayTotal}
                        </>
                      )}
                    </Button>

                    {/* ── Security footer ── */}
                    <div className="flex items-center justify-center gap-4 text-[11px] text-zinc-600">
                      <span className="flex items-center gap-1">
                        <Shield className="w-3.5 h-3.5" />
                        Pagamento Seguro (SSL)
                      </span>
                      <span className="flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5" />
                        Chave API protegida (S2S)
                      </span>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* ══════════════════════════════════════
                  State: MB WAY — Waiting confirmation
                  ══════════════════════════════════════ */}
              {result?.success && selectedMethod === "mb_way" && (
                <motion.div
                  key="mbway-success"
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <div className="glass rounded-2xl p-6 md:p-8 border border-red-500/20 text-center">
                    <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6">
                      <Smartphone className="w-10 h-10 text-red-400 animate-pulse" />
                    </div>
                    <h2 className="text-xl font-bold text-white mb-2">
                      Notificação MB WAY Enviada
                    </h2>
                    <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
                      Abra a sua app MB WAY e confirme o pagamento de{" "}
                      <strong className="text-white">{formatEur(totalCents)}</strong>.
                    </p>
                    <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 mb-6 max-w-xs mx-auto">
                      <p className="text-xs text-zinc-500 mb-1">Número enviado</p>
                      <p className="text-lg font-mono font-bold text-white">+351 {phone}</p>
                    </div>
                    <p className="text-xs text-zinc-500 mb-6">
                      O pagamento é processado automaticamente após a confirmação na app.
                      Não feche esta página.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <Button
                        onClick={() => {
                          setResult(null);
                          router.push("/order/success");
                        }}
                        className="bg-green-600 hover:bg-green-500 text-white rounded-xl min-h-[44px]"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Já paguei
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setResult(null);
                          hasMountedCard.current = false;
                        }}
                        className="border-white/[0.1] text-zinc-400 hover:text-white hover:bg-white/[0.06] rounded-xl min-h-[44px]"
                      >
                        Tentar novamente
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ══════════════════════════════════════
                  State: MULTIBANCO — Reference display
                  ══════════════════════════════════════ */}
              {result?.success && selectedMethod === "multibanco" && multibancoData && (
                <motion.div
                  key="multibanco-success"
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <div className="glass rounded-2xl p-6 md:p-8 border border-blue-500/20">
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                        <Building2 className="w-8 h-8 text-blue-400" />
                      </div>
                      <h2 className="text-xl font-bold text-white mb-1">
                        Dados para Pagamento Multibanco
                      </h2>
                      <p className="text-sm text-zinc-400">
                        Dirija-se a qualquer multibanco ou use a sua app bancária.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Entity */}
                      <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-5">
                        <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1">
                          Entidade
                        </p>
                        <p className="text-2xl md:text-3xl font-bold font-mono text-white tracking-wider">
                          {multibancoData.entity}
                        </p>
                      </div>

                      {/* Reference */}
                      <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-5">
                        <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1">
                          Referência
                        </p>
                        <p className="text-2xl md:text-3xl font-bold font-mono text-white tracking-wider">
                          {multibancoData.reference}
                        </p>
                      </div>

                      {/* Amount */}
                      <div className="rounded-xl bg-blue-500/[0.06] border border-blue-500/20 p-5">
                        <p className="text-[10px] font-mono uppercase tracking-widest text-blue-400 mb-1">
                          Montante
                        </p>
                        <p className="text-2xl md:text-3xl font-bold text-white">
                          {formatEur(multibancoData.amount)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 p-4 rounded-xl bg-amber-500/[0.06] border border-amber-500/20">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          O pagamento pode demorar até 2 dias úteis a ser processado.
                          Guarde estes dados. Enviámos também para{" "}
                          <strong className="text-white">{email}</strong>.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 mt-6">
                      <Button
                        onClick={() => router.push("/")}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-xl min-h-[44px]"
                      >
                        Voltar à Loja
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setResult(null);
                          hasMountedCard.current = false;
                        }}
                        className="border-white/[0.1] text-zinc-400 hover:text-white hover:bg-white/[0.06] rounded-xl min-h-[44px]"
                      >
                        Novo Pagamento
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ══════════════════════════════════════
                  State: CARD — SDK iframe
                  ══════════════════════════════════════ */}
              {result?.success && selectedMethod === "card" && cardData && (
                <motion.div
                  key="card-success"
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <div className="glass rounded-2xl p-6 md:p-8 border border-purple-500/20">
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
                        <CreditCard className="w-8 h-8 text-purple-400" />
                      </div>
                      <h2 className="text-xl font-bold text-white mb-1">
                        Pagamento com Cartão
                      </h2>
                      <p className="text-sm text-zinc-400">
                        Insira os dados do cartão no formulário seguro abaixo.
                      </p>
                    </div>

                    {/* XPay SDK mount point */}
                    <div
                      id="payment-element"
                      ref={cardMountRef}
                      className="min-h-[180px] rounded-xl bg-white/[0.03] border border-white/[0.06] mb-6"
                    />

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button
                        onClick={() => router.push("/order/success")}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-xl min-h-[44px]"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Simular Pagamento Concluído
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setResult(null);
                          hasMountedCard.current = false;
                        }}
                        className="border-white/[0.1] text-zinc-400 hover:text-white hover:bg-white/[0.06] rounded-xl min-h-[44px]"
                      >
                        Voltar
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ══════════════════════════════════════
                  State: PIX — QR Code + Copy
                  ══════════════════════════════════════ */}
              {result?.success && selectedMethod === "pix" && pixData && (
                <motion.div
                  key="pix-success"
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <div className="glass rounded-2xl p-6 md:p-8 border border-green-500/20">
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                        <QrCode className="w-8 h-8 text-green-400" />
                      </div>
                      <h2 className="text-xl font-bold text-white mb-1">
                        Pagamento via PIX
                      </h2>
                      <p className="text-sm text-zinc-400">
                        Escaneie o QR Code ou copie o código abaixo.
                      </p>
                    </div>

                    {/* QR Code Image */}
                    <div className="flex justify-center mb-6">
                      <div className="rounded-2xl bg-white p-4 inline-block">
                        <img
                          src={pixData.qr_code_url}
                          alt="QR Code PIX"
                          width={200}
                          height={200}
                          className="w-48 h-48 md:w-52 md:h-52"
                        />
                      </div>
                    </div>

                    {/* Copy & Paste Code */}
                    <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-5 mb-6">
                      <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2">
                        Código PIX (Copia e Cola)
                      </p>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 text-xs text-green-400 bg-black/40 rounded-lg p-3 font-mono break-all leading-relaxed max-h-24 overflow-y-auto">
                          {pixData.copy_and_paste_code}
                        </code>
                        <Button
                          type="button"
                          onClick={() => handleCopy(pixData.copy_and_paste_code)}
                          className="flex-shrink-0 h-12 px-4 rounded-xl bg-green-600 hover:bg-green-500 text-white min-w-[44px] min-h-[44px]"
                          aria-label="Copiar código PIX"
                        >
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>

                    {/* Amount in BRL */}
                    <div className="rounded-xl bg-green-500/[0.06] border border-green-500/20 p-4 mb-6 text-center">
                      <p className="text-xs text-zinc-400">Valor aproximado</p>
                      <p className="text-xl font-bold text-white mt-1">{displayTotal}</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button
                        onClick={() => router.push("/order/success")}
                        className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white rounded-xl min-h-[44px]"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Já paguei
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setResult(null);
                          hasMountedCard.current = false;
                        }}
                        className="border-white/[0.1] text-zinc-400 hover:text-white hover:bg-white/[0.06] rounded-xl min-h-[44px]"
                      >
                        Novo Pagamento
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ══════════════════════════════════════
              RIGHT: Order Summary
              ══════════════════════════════════════ */}
          <div className="lg:col-span-2">
            <div className="glass rounded-2xl p-5 md:p-6 border border-white/[0.06] lg:sticky lg:top-24">
              <h2 className="text-sm font-semibold text-white mb-4">Resumo da Encomenda</h2>

              {/* Cart Items */}
              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1 custom-scrollbar">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]"
                  >
                    {/* Thumbnail */}
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-white/[0.04] flex-shrink-0 relative">
                      {item.image.startsWith("http") || item.image.startsWith("/") ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      ) : (
                        <div className={`w-full h-full bg-gradient-to-br ${item.image}`} />
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white font-medium truncate">{item.name}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {item.quantity}x {item.priceEur.toFixed(2)} EUR
                      </p>
                    </div>

                    {/* Price + Remove */}
                    <div className="flex flex-col items-end gap-1">
                      <p className="text-sm font-semibold text-white whitespace-nowrap">
                        {(item.priceEur * item.quantity).toFixed(2)} EUR
                      </p>
                      {!result && (
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-zinc-600 hover:text-red-400 transition-colors min-h-[24px] min-w-[24px] flex items-center justify-center"
                          aria-label={`Remover ${item.name}`}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-4 bg-white/[0.06]" />

              {/* Quantities */}
              {items.some((i) => i.quantity > 1) && (
                <div className="space-y-1 mb-3">
                  {items
                    .filter((i) => i.quantity > 1)
                    .map((item) => (
                      <div key={`qty-${item.id}`} className="flex items-center justify-between">
                        <span className="text-xs text-zinc-500">
                          {item.name} (x{item.quantity})
                        </span>
                        {!result && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-7 h-7 rounded-md bg-white/[0.04] hover:bg-white/[0.08] flex items-center justify-center text-zinc-400 transition-colors"
                              aria-label="Diminuir quantidade"
                            >
                              −
                            </button>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-7 h-7 rounded-md bg-white/[0.04] hover:bg-white/[0.08] flex items-center justify-center text-zinc-400 transition-colors"
                              aria-label="Aumentar quantidade"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              )}

              {/* Totals */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Subtotal</span>
                  <span className="text-white">{formatEur(subtotalCents)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Envio</span>
                  <span className={shippingCents === 0 ? "text-green-400" : "text-white"}>
                    {shippingCents === 0 ? "Grátis" : formatEur(shippingCents)}
                  </span>
                </div>
                {shippingCents > 0 && (
                  <p className="text-[10px] text-zinc-600">
                    Envio grátis em encomendas acima de 50,00 EUR
                  </p>
                )}
                <Separator className="bg-white/[0.06]" />
                <div className="flex justify-between text-base font-bold">
                  <span className="text-white">Total</span>
                  <span className="text-gradient-ultra">
                    {isBrl ? displayTotal : formatEur(totalCents)}
                  </span>
                </div>
                {isBrl && (
                  <p className="text-[10px] text-zinc-600 text-right">
                    ≈ {formatEur(totalCents)} (câmbio aproximado)
                  </p>
                )}
              </div>

              <Separator className="my-4 bg-white/[0.06]" />

              {/* Trust Badges */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <Shield className="w-4 h-4 text-green-400" />
                  <span>Pagamento 100% seguro</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <Truck className="w-4 h-4 text-cyan-400" />
                  <span>Entrega em 24-48h (Portugal Continental)</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <Clock className="w-4 h-4 text-purple-400" />
                  <span>Garantia de 3 anos em todos os produtos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}