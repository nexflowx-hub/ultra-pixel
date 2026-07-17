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
  Lock,
  MapPin,
  Package,
  FileText,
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

interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  postalCode: string;
  nif: string;
  notes: string;
}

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
// Payment Method Config — with official logos
// ──────────────────────────────────────────────

const paymentMethods: {
  id: PaymentMethod;
  label: string;
  subtitle: string;
  logoSrc: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  color: string;
  activeColor: string;
  fields: ("phone" | "email")[];
  currency: string;
}[] = [
  {
    id: "mb_way",
    label: "MB WAY",
    subtitle: "Pagamento instantâneo por telemóvel",
    logoSrc: "/images/payments/logo_mbway.png",
    logoAlt: "MB WAY",
    logoWidth: 80,
    logoHeight: 32,
    color: "text-red-400",
    activeColor: "border-red-500/40 bg-red-500/[0.06]",
    fields: ["phone"],
    currency: "EUR",
  },
  {
    id: "multibanco",
    label: "Multibanco",
    subtitle: "Pagamento ATM em qualquer multibanco",
    logoSrc: "/images/payments/logo_multibanco.png",
    logoAlt: "Multibanco",
    logoWidth: 100,
    logoHeight: 32,
    color: "text-blue-400",
    activeColor: "border-blue-500/40 bg-blue-500/[0.06]",
    fields: ["email"],
    currency: "EUR",
  },
  {
    id: "card",
    label: "Cartão",
    subtitle: "Visa, Mastercard, Maestro",
    logoSrc: "/images/payments/visa.svg",
    logoAlt: "Visa",
    logoWidth: 60,
    logoHeight: 20,
    color: "text-purple-400",
    activeColor: "border-purple-500/40 bg-purple-500/[0.06]",
    fields: ["email"],
    currency: "EUR",
  },
  {
    id: "pix",
    label: "PIX",
    subtitle: "Pagamento instantâneo (Brasil)",
    logoSrc: "/images/payments/pix.svg",
    logoAlt: "PIX",
    logoWidth: 48,
    logoHeight: 48,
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
// Shipping Address Section
// ──────────────────────────────────────────────

function ShippingSection({ shipping, onChange }: {
  shipping: ShippingAddress;
  onChange: (field: keyof ShippingAddress, value: string) => void;
}) {
  return (
    <section className="glass rounded-2xl p-5 md:p-6 border border-white/[0.06]">
      <h2 className="text-sm font-semibold text-white mb-1 flex items-center gap-2">
        <span className="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-[10px] font-mono text-cyan-400">
          1
        </span>
        Dados de Entrega
      </h2>
      <p className="text-[11px] text-zinc-500 mb-5 ml-8">
        Preencha o endereço para receber a sua encomenda.
      </p>

      <div className="space-y-4">
        {/* Row: Nome + NIF */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="ship-name" className="text-zinc-400 text-xs">
              Nome Completo <span className="text-red-400">*</span>
            </Label>
            <div className="relative">
              <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
              <Input
                id="ship-name"
                type="text"
                placeholder="João Silva"
                required
                value={shipping.fullName}
                onChange={(e) => onChange("fullName", e.target.value)}
                className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-zinc-600 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/20 h-12 pl-10"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="ship-nif" className="text-zinc-400 text-xs">
              NIF <span className="text-zinc-600">(opcional)</span>
            </Label>
            <div className="relative">
              <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
              <Input
                id="ship-nif"
                type="text"
                placeholder="123456789"
                value={shipping.nif}
                onChange={(e) => onChange("nif", e.target.value.replace(/\D/g, "").slice(0, 9))}
                className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-zinc-600 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/20 h-12 pl-10"
              />
            </div>
          </div>
        </div>

        {/* Morada */}
        <div className="space-y-2">
          <Label htmlFor="ship-street" className="text-zinc-400 text-xs">
            Morada <span className="text-red-400">*</span>
          </Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
            <Input
              id="ship-street"
              type="text"
              placeholder="Rua Augusta, Nº 42, 3º Esq."
              required
              value={shipping.street}
              onChange={(e) => onChange("street", e.target.value)}
              className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-zinc-600 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/20 h-12 pl-10"
            />
          </div>
        </div>

        {/* Row: Cidade + Código Postal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="ship-city" className="text-zinc-400 text-xs">
              Cidade <span className="text-red-400">*</span>
            </Label>
            <Input
              id="ship-city"
              type="text"
              placeholder="Lisboa"
              required
              value={shipping.city}
              onChange={(e) => onChange("city", e.target.value)}
              className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-zinc-600 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/20 h-12"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ship-postal" className="text-zinc-400 text-xs">
              Código Postal <span className="text-red-400">*</span>
            </Label>
            <Input
              id="ship-postal"
              type="text"
              placeholder="1000-001"
              required
              value={shipping.postalCode}
              onChange={(e) => onChange("postalCode", e.target.value)}
              className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-zinc-600 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/20 h-12"
            />
          </div>
        </div>

        {/* Notas */}
        <div className="space-y-2">
          <Label htmlFor="ship-notes" className="text-zinc-400 text-xs">
            Notas para a entrega <span className="text-zinc-600">(opcional)</span>
          </Label>
          <Input
            id="ship-notes"
            type="text"
            placeholder="Portaria 12, tocar 2x..."
            value={shipping.notes}
            onChange={(e) => onChange("notes", e.target.value)}
            className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-zinc-600 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/20 h-12"
          />
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────
// Payment Method Selector — with official logos
// ──────────────────────────────────────────────

function PaymentMethodCard({
  method,
  isActive,
  onSelect,
}: {
  method: (typeof paymentMethods)[number];
  isActive: boolean;
  onSelect: () => void;
}) {
  const isPng = method.logoSrc.endsWith(".png");

  return (
    <button
      type="button"
      onClick={onSelect}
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
      {/* Logo container */}
      <div
        className={`w-14 h-10 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden ${
          isActive ? "bg-white/10" : "bg-white/[0.04]"
        }`}
      >
        {isPng ? (
          <Image
            src={method.logoSrc}
            alt={method.logoAlt}
            width={method.logoWidth}
            height={method.logoHeight}
            className="object-contain"
            unoptimized
          />
        ) : (
          <Image
            src={method.logoSrc}
            alt={method.logoAlt}
            width={method.logoWidth}
            height={method.logoHeight}
            className={`object-contain ${
              method.id === 'card'
                ? 'brightness-0 invert opacity-80'
                : method.id === 'pix'
                  ? 'opacity-90'
                  : 'brightness-0 invert opacity-80'
            }`}
          />
        )}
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
}

// ──────────────────────────────────────────────
// Card payment extra logos row
// ──────────────────────────────────────────────

function CardLogosRow() {
  return (
    <div className="flex items-center gap-2 mt-2">
      <span className="text-[10px] text-zinc-500 mr-1">Aceites:</span>
      <Image
        src="/images/payments/visa.svg"
        alt="Visa"
        width={36}
        height={12}
        className="brightness-0 invert opacity-50"
      />
      <Image
        src="/images/payments/mastercard.svg"
        alt="Mastercard"
        width={36}
        height={12}
        className="opacity-50"
      />
    </div>
  );
}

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

  // ── Derived: physical vs digital ──
  const hasPhysicalItems = items.some((i) => !i.isDigital);

  // ── State ──
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("mb_way");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<PaymentResult | null>(null);
  const [copied, setCopied] = useState(false);
  const cardMountRef = useRef<HTMLDivElement>(null);
  const hasMountedCard = useRef(false);

  // ── Shipping State ──
  const [shipping, setShipping] = useState<ShippingAddress>({
    fullName: "",
    street: "",
    city: "",
    postalCode: "",
    nif: "",
    notes: "",
  });

  const handleShippingChange = useCallback((field: keyof ShippingAddress, value: string) => {
    setShipping((prev) => ({ ...prev, [field]: value }));
  }, []);

  // ── Totals ──
  const subtotalCents = Math.round(getSubtotal() * 100);
  const shippingCents = hasPhysicalItems
    ? subtotalCents >= 5000
      ? 0
      : 399 // free above €50 for physical
    : 0; // digital = free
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
          cardMountRef.current.innerHTML = `
            <div class="p-6 text-center text-zinc-400 text-sm border border-dashed border-white/10 rounded-xl">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 mx-auto mb-2 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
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

      // Validate shipping if physical items
      if (hasPhysicalItems) {
        if (!shipping.fullName.trim()) {
          toast.error("Insira o nome completo para a entrega.");
          return;
        }
        if (!shipping.street.trim()) {
          toast.error("Insira a morada de entrega.");
          return;
        }
        if (!shipping.city.trim()) {
          toast.error("Insira a cidade.");
          return;
        }
        if (!shipping.postalCode.trim()) {
          toast.error("Insira o código postal.");
          return;
        }
      }

      // Validate payment fields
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
        const payload: Record<string, unknown> = {
          amount: totalCents,
          currency: activeMethodConfig.currency,
          paymentMethod: selectedMethod,
          customer: {
            name: hasPhysicalItems ? shipping.fullName.trim() : undefined,
            phone: phone.trim() || undefined,
            email: email.trim() || undefined,
          },
          metadata: {
            store: "ultrapixel",
            items: items.map((i) => `${i.name} x${i.quantity}`).join(", "),
          },
        };

        // Include shipping address in metadata if physical
        if (hasPhysicalItems) {
          (payload.metadata as Record<string, string>).shipping_name = shipping.fullName.trim();
          (payload.metadata as Record<string, string>).shipping_street = shipping.street.trim();
          (payload.metadata as Record<string, string>).shipping_city = shipping.city.trim();
          (payload.metadata as Record<string, string>).shipping_postal = shipping.postalCode.trim();
          if (shipping.nif.trim()) {
            (payload.metadata as Record<string, string>).shipping_nif = shipping.nif.trim();
          }
          if (shipping.notes.trim()) {
            (payload.metadata as Record<string, string>).shipping_notes = shipping.notes.trim();
          }
        }

        // Card payment needs return URL
        if (selectedMethod === "card") {
          payload.returnUrl = `${window.location.origin}/order/success`;
        }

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

        if (selectedMethod === "mb_way") {
          toast.success("Notificação enviada! Confirme o pagamento na sua app MB WAY.", {
            duration: 8000,
          });
          clearCart();
        } else if (selectedMethod === "multibanco" || selectedMethod === "pix") {
          clearCart();
        }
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
      totalCents,
      activeMethodConfig.currency,
      items,
      clearCart,
      hasPhysicalItems,
      shipping,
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
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-10 pb-20">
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
              LEFT: Form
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
                    {/* ── Step 1: Shipping (physical products only) ── */}
                    {hasPhysicalItems && (
                      <ShippingSection shipping={shipping} onChange={handleShippingChange} />
                    )}

                    {/* ── Step 2: Payment Method Selection (with official logos) ── */}
                    <section className="glass rounded-2xl p-5 md:p-6 border border-white/[0.06]">
                      <h2 className="text-sm font-semibold text-white mb-1 flex items-center gap-2">
                        <span className={`w-6 h-6 rounded-full ${hasPhysicalItems ? "bg-purple-500/20 border-purple-500/30 text-purple-400" : "bg-cyan-500/20 border-cyan-500/30 text-cyan-400"} border flex items-center justify-center text-[10px] font-mono`}>
                          {hasPhysicalItems ? "2" : "1"}
                        </span>
                        Método de Pagamento
                      </h2>
                      <p className="text-[11px] text-zinc-500 mb-4 ml-8">
                        Selecione o método de pagamento preferido.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {paymentMethods.map((method) => (
                          <PaymentMethodCard
                            key={method.id}
                            method={method}
                            isActive={selectedMethod === method.id}
                            onSelect={() => {
                              setSelectedMethod(method.id);
                              setResult(null);
                              hasMountedCard.current = false;
                            }}
                          />
                        ))}
                      </div>

                      {/* Extra card logos */}
                      {selectedMethod === "card" && (
                        <div className="mt-3">
                          <CardLogosRow />
                        </div>
                      )}
                    </section>

                    {/* ── Step 3: Method-specific Fields ── */}
                    <section className="glass rounded-2xl p-5 md:p-6 border border-white/[0.06]">
                      <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                        <span className={`w-6 h-6 rounded-full ${hasPhysicalItems ? "bg-pink-500/20 border-pink-500/30 text-pink-400" : "bg-purple-500/20 border-purple-500/30 text-purple-400"} border flex items-center justify-center text-[10px] font-mono`}>
                          {hasPhysicalItems ? "3" : "2"}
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
                              <div className="flex items-center gap-2 mt-1">
                                <Image
                                  src="/images/payments/logo_mbway.png"
                                  alt="MB WAY"
                                  width={60}
                                  height={24}
                                  className="opacity-40"
                                  unoptimized
                                />
                                <p className="text-[11px] text-zinc-600">
                                  Vai receber uma notificação na sua app MB WAY para confirmar o pagamento.
                                </p>
                              </div>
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
                                <div className="flex items-center gap-2 mt-1">
                                  <Image
                                    src="/images/payments/logo_multibanco.png"
                                    alt="Multibanco"
                                    width={70}
                                    height={24}
                                    className="opacity-40"
                                    unoptimized
                                  />
                                  <p className="text-[11px] text-zinc-600">
                                    Vai receber os dados de pagamento (Entidade, Referência) após submeter.
                                  </p>
                                </div>
                              )}
                              {selectedMethod === "card" && (
                                <div className="flex items-center gap-2 mt-1">
                                  <Image
                                    src="/images/payments/visa.svg"
                                    alt="Visa"
                                    width={36}
                                    height={12}
                                    className="opacity-40 brightness-0 invert"
                                  />
                                  <Image
                                    src="/images/payments/mastercard.svg"
                                    alt="Mastercard"
                                    width={36}
                                    height={12}
                                    className="opacity-40"
                                  />
                                  <p className="text-[11px] text-zinc-600">
                                    O formulário seguro do cartão será carregado após submeter.
                                  </p>
                                </div>
                              )}
                              {selectedMethod === "pix" && (
                                <div className="flex items-center gap-2 mt-1">
                                  <Image
                                    src="/images/payments/pix.svg"
                                    alt="PIX"
                                    width={24}
                                    height={24}
                                    className="opacity-40"
                                  />
                                  <p className="text-[11px] text-zinc-600">
                                    Vai receber o QR Code e código PIX após submeter.
                                  </p>
                                </div>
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
                      <Image
                        src="/images/payments/logo_mbway.png"
                        alt="MB WAY"
                        width={48}
                        height={48}
                        className="object-contain animate-pulse"
                        unoptimized
                      />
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
                      <div className="w-20 h-20 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                        <Image
                          src="/images/payments/logo_multibanco.png"
                          alt="Multibanco"
                          width={64}
                          height={64}
                          className="object-contain"
                          unoptimized
                        />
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
                      <div className="flex items-center justify-center gap-3 mb-4">
                        <Image
                          src="/images/payments/visa.svg"
                          alt="Visa"
                          width={48}
                          height={16}
                          className="brightness-0 invert"
                        />
                        <Image
                          src="/images/payments/mastercard.svg"
                          alt="Mastercard"
                          width={48}
                          height={16}
                          className="opacity-80"
                        />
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
                        <Image
                          src="/images/payments/pix.svg"
                          alt="PIX"
                          width={40}
                          height={40}
                          className="opacity-90"
                        />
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
                      {item.imageUrl ? (
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      ) : item.image.startsWith("http") || item.image.startsWith("/") ? (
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
                      {item.isDigital && (
                        <span className="inline-block text-[9px] font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-1.5 py-0.5 rounded mt-1">
                          DIGITAL
                        </span>
                      )}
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

              {/* Shipping address summary (when filled) */}
              {hasPhysicalItems && shipping.fullName && !result && (
                <>
                  <div className="rounded-xl bg-cyan-500/[0.04] border border-cyan-500/15 p-3 mb-3">
                    <div className="flex items-start gap-2">
                      <Truck className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs text-white font-medium truncate">{shipping.fullName}</p>
                        <p className="text-[11px] text-zinc-400 truncate">{shipping.street}</p>
                        <p className="text-[11px] text-zinc-400 truncate">
                          {shipping.postalCode} {shipping.city}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Totals */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Subtotal</span>
                  <span className="text-white">{formatEur(subtotalCents)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">
                    Envio
                    {!hasPhysicalItems && (
                      <span className="text-[10px] text-cyan-400 ml-1">(digital)</span>
                    )}
                  </span>
                  <span className={shippingCents === 0 ? "text-green-400" : "text-white"}>
                    {shippingCents === 0
                      ? hasPhysicalItems
                        ? "Grátis"
                        : "N/A"
                      : formatEur(shippingCents)}
                  </span>
                </div>
                {hasPhysicalItems && shippingCents > 0 && (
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
                {hasPhysicalItems && (
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <Truck className="w-4 h-4 text-cyan-400" />
                    <span>Entrega em 24-48h (Portugal Continental)</span>
                  </div>
                )}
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