"use client";

import { motion } from "framer-motion";
import { Truck, Shield, Lock, Headphones, type LucideIcon } from "lucide-react";

// ──────────────────────────────────────────────
// Trust item configuration
// ──────────────────────────────────────────────

interface TrustItem {
  icon: LucideIcon;
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
  orbColor: string;
  borderHover: string;
  glowHover: string;
}

const trustItems: TrustItem[] = [
  {
    icon: Truck,
    title: "Envio Expresso",
    description:
      "Entrega em 24h em Portugal Continental. Rastreamento em tempo real.",
    iconBg: "bg-purple-500/15",
    iconColor: "text-purple-400",
    orbColor: "bg-purple-500/10",
    borderHover: "group-hover:border-purple-500/30",
    glowHover: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.12)]",
  },
  {
    icon: Shield,
    title: "Garantia Alargada",
    description: "Até 3 anos de garantia em todos os produtos. Sem complicações.",
    iconBg: "bg-cyan-500/15",
    iconColor: "text-cyan-400",
    orbColor: "bg-cyan-500/10",
    borderHover: "group-hover:border-cyan-500/30",
    glowHover: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.12)]",
  },
  {
    icon: Lock,
    title: "Pagamento Seguro",
    description:
      "Pagamento 100% encriptado com SSL. Cartão, MB Way, PayPal.",
    iconBg: "bg-pink-500/15",
    iconColor: "text-pink-400",
    orbColor: "bg-pink-500/10",
    borderHover: "group-hover:border-pink-500/30",
    glowHover: "group-hover:shadow-[0_0_30px_rgba(236,72,153,0.12)]",
  },
  {
    icon: Headphones,
    title: "Suporte 24/7",
    description:
      "Assistência dedicada via chat AI e email. Resposta em minutos.",
    iconBg: "bg-green-500/15",
    iconColor: "text-green-400",
    orbColor: "bg-green-500/10",
    borderHover: "group-hover:border-green-500/30",
    glowHover: "group-hover:shadow-[0_0_30px_rgba(34,197,94,0.12)]",
  },
];

// ──────────────────────────────────────────────
// Animation variants
// ──────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
};

// ──────────────────────────────────────────────
// Trust Card component
// ──────────────────────────────────────────────

function TrustCard({ item }: { item: TrustItem }) {
  const IconComponent = item.icon;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`group relative glass rounded-2xl p-6 md:p-8 cursor-default overflow-hidden
        border border-white/[0.06]
        ${item.borderHover}
        ${item.glowHover}
        transition-all duration-300`}
    >
      {/* Background gradient orb */}
      <div
        className={`absolute -top-10 -right-10 w-32 h-32 ${item.orbColor} rounded-full blur-3xl transition-opacity duration-300 opacity-60 group-hover:opacity-100`}
      />

      {/* Top accent line */}
      <div
        className={`absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent ${
          item.iconColor === "text-purple-400"
            ? "via-purple-500"
            : item.iconColor === "text-cyan-400"
              ? "via-cyan-500"
              : item.iconColor === "text-pink-400"
                ? "via-pink-500"
                : "via-green-500"
        } to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-300`}
      />

      <div className="relative z-10">
        {/* Icon circle */}
        <div
          className={`w-10 h-10 rounded-full ${item.iconBg} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}
        >
          <IconComponent className={`w-5 h-5 ${item.iconColor}`} />
        </div>

        {/* Title */}
        <h3 className="text-white font-semibold text-base mb-2">{item.title}</h3>

        {/* Description */}
        <p className="text-zinc-500 text-sm leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

// ──────────────────────────────────────────────
// Main TrustSection component
// ──────────────────────────────────────────────

export default function TrustSection() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-6 lg:px-8 w-full max-w-7xl mx-auto">
      {/* Gradient separator line at top */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-purple-500/40 to-transparent mb-12 md:mb-16" />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12 md:mb-14"
      >
        <span className="block text-zinc-600 font-mono text-xs tracking-[0.2em] uppercase mb-3">
          CONFIANÇA
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
          Porquê comprar na UltraPixel?
        </h2>
        <p className="text-zinc-500 text-sm md:text-base">
          A tua confiança é a nossa prioridade
        </p>
      </motion.div>

      {/* Trust items grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
      >
        {trustItems.map((item) => (
          <TrustCard key={item.title} item={item} />
        ))}
      </motion.div>
    </section>
  );
}
