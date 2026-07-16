"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight, Zap } from "lucide-react";
import { digitalProducts, formatDigitalPrice, type DigitalProduct } from "@/data/digitalProducts";

// ──────────────────────────────────────────────
// Category filter config
// ──────────────────────────────────────────────

const filterTabs = ["Todos", "Saúde", "Comércio", "Tech", "Serviços"] as const;
type FilterTab = (typeof filterTabs)[number];

// ──────────────────────────────────────────────
// Accent color mappings
// ──────────────────────────────────────────────

const accentMap = {
  purple: {
    gradient: "from-purple-500 to-violet-500",
    checkColor: "text-purple-400",
    orbColor: "bg-purple-500/15",
    orbHover: "group-hover:bg-purple-500/25",
    borderHover: "group-hover:border-purple-500/30",
    glowHover: "group-hover:shadow-[0_0_40px_rgba(168,85,247,0.15)]",
    priceGlow: "group-hover:[text-shadow:0_0_12px_rgba(168,85,247,0.6)]",
    btnGradient: "from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500",
    badgeBg: "bg-purple-500/15 border-purple-500/20",
    badgeText: "text-purple-400",
    topLine: "via-purple-500",
  },
  cyan: {
    gradient: "from-cyan-500 to-teal-500",
    checkColor: "text-cyan-400",
    orbColor: "bg-cyan-500/15",
    orbHover: "group-hover:bg-cyan-500/25",
    borderHover: "group-hover:border-cyan-500/30",
    glowHover: "group-hover:shadow-[0_0_40px_rgba(6,182,212,0.15)]",
    priceGlow: "group-hover:[text-shadow:0_0_12px_rgba(6,182,212,0.6)]",
    btnGradient: "from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500",
    badgeBg: "bg-cyan-500/15 border-cyan-500/20",
    badgeText: "text-cyan-400",
    topLine: "via-cyan-500",
  },
  magenta: {
    gradient: "from-pink-500 to-fuchsia-500",
    checkColor: "text-pink-400",
    orbColor: "bg-pink-500/15",
    orbHover: "group-hover:bg-pink-500/25",
    borderHover: "group-hover:border-pink-500/30",
    glowHover: "group-hover:shadow-[0_0_40px_rgba(236,72,153,0.15)]",
    priceGlow: "group-hover:[text-shadow:0_0_12px_rgba(236,72,153,0.6)]",
    btnGradient: "from-pink-600 to-fuchsia-600 hover:from-pink-500 hover:to-fuchsia-500",
    badgeBg: "bg-pink-500/15 border-pink-500/20",
    badgeText: "text-pink-400",
    topLine: "via-pink-500",
  },
  green: {
    gradient: "from-green-500 to-emerald-500",
    checkColor: "text-green-400",
    orbColor: "bg-green-500/15",
    orbHover: "group-hover:bg-green-500/25",
    borderHover: "group-hover:border-green-500/30",
    glowHover: "group-hover:shadow-[0_0_40px_rgba(34,197,94,0.15)]",
    priceGlow: "group-hover:[text-shadow:0_0_12px_rgba(34,197,94,0.6)]",
    btnGradient: "from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500",
    badgeBg: "bg-green-500/15 border-green-500/20",
    badgeText: "text-green-400",
    topLine: "via-green-500",
  },
  orange: {
    gradient: "from-orange-500 to-amber-500",
    checkColor: "text-orange-400",
    orbColor: "bg-orange-500/15",
    orbHover: "group-hover:bg-orange-500/25",
    borderHover: "group-hover:border-orange-500/30",
    glowHover: "group-hover:shadow-[0_0_40px_rgba(249,115,22,0.15)]",
    priceGlow: "group-hover:[text-shadow:0_0_12px_rgba(249,115,22,0.6)]",
    btnGradient: "from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500",
    badgeBg: "bg-orange-500/15 border-orange-500/20",
    badgeText: "text-orange-400",
    topLine: "via-orange-500",
  },
} as const;

// ──────────────────────────────────────────────
// Animation variants
// ──────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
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
// Digital Product Card
// ──────────────────────────────────────────────

function DigitalProductCard({
  product,
  index,
}: {
  product: DigitalProduct;
  index: number;
}) {
  const colors = accentMap[product.accentColor];

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.03, y: -6 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`group relative glass rounded-2xl overflow-hidden cursor-pointer
        border border-white/[0.06]
        ${colors.borderHover}
        ${colors.glowHover}
        transition-all duration-300`}
    >
      {/* Background gradient orb */}
      <div
        className={`absolute -top-10 -right-10 w-40 h-40 ${colors.orbColor} rounded-full blur-3xl ${colors.orbHover} transition-colors duration-300`}
      />

      {/* Top accent line */}
      <div
        className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent ${colors.topLine} to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300`}
      />

      {/* ── Image Section ── */}
      <div className="relative h-[180px] overflow-hidden bg-[#0a0a0b]">
        {/* Real workflow image */}
        <img
          src={product.image}
          alt={`${product.title} — Workflow N8N de ${product.subtitle}`}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Colored overlay for theme consistency */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-30 group-hover:opacity-20 transition-opacity duration-300`}
        />

        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/70 to-[#0a0a0b]/30" />

        {/* Category badge — top left */}
        <div className="absolute top-4 left-4 z-10">
          <span
            className={`text-[10px] font-mono font-bold uppercase tracking-wider ${colors.badgeText} ${colors.badgeBg} border backdrop-blur-sm px-2.5 py-1 rounded-full`}
          >
            {product.category}
          </span>
        </div>

        {/* Price badge — top right */}
        <div className="absolute top-4 right-4 z-10">
          <span
            className={`text-sm font-bold text-white ${colors.priceGlow} bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full border border-white/[0.08] transition-all duration-300`}
          >
            {formatDigitalPrice(product.priceEur)}
          </span>
        </div>

        {/* Title + Subtitle over image */}
        <div className="absolute bottom-0 left-0 right-0 z-10 p-5 pt-8">
          <h3 className="text-xl font-bold text-white mb-0.5">
            {product.title}
          </h3>
          <p className="text-sm text-zinc-400">{product.subtitle}</p>
        </div>
      </div>

      {/* ── Content Section ── */}
      <div className="relative z-10 p-5 pt-4">
        {/* Benefits list */}
        <ul className="space-y-2 mb-4">
          {product.benefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2.5">
              <CheckCircle2
                className={`w-4 h-4 mt-0.5 flex-shrink-0 ${colors.checkColor}`}
              />
              <span className="text-sm text-zinc-300 leading-snug">
                {benefit}
              </span>
            </li>
          ))}
        </ul>

        {/* SaaS Pack badges */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {product.saasPack.map((saas) => (
            <span
              key={saas}
              className="text-[10px] font-mono text-zinc-400 bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 rounded-full whitespace-nowrap"
            >
              {saas}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <button
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl
            bg-gradient-to-r ${colors.btnGradient}
            text-white text-sm font-semibold
            transition-all duration-300
            hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]
            active:scale-[0.98] min-h-[44px]`}
          aria-label={`Explorar workflow ${product.title}`}
        >
          <span>Explorar Workflow</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}

// ──────────────────────────────────────────────
// Main DigitalProducts Component
// ──────────────────────────────────────────────

export default function DigitalProducts() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("Todos");

  const filteredProducts =
    activeFilter === "Todos"
      ? digitalProducts
      : digitalProducts.filter((p) => p.category === activeFilter);

  return (
    <section id="workflows" className="py-16 md:py-24 px-4 md:px-6 lg:px-8 w-full max-w-7xl mx-auto">
      {/* Gradient separator line at top */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent mb-12 md:mb-16" />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10 md:mb-14"
      >
        <span className="block text-zinc-500 font-mono text-sm tracking-widest mb-3">
          PRODUTOS DIGITAIS
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Workflows N8N & Automação
        </h2>
        <p className="text-zinc-500 text-sm max-w-xl">
          Soluções de automação prontas a deploy. Workflows N8N testados em
          produção.
        </p>
        {/* Gradient line separator */}
        <div className="h-px w-24 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-60 mt-4" />
      </motion.div>

      {/* Category Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex flex-wrap gap-2 mb-10"
      >
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`
                px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 min-h-[44px]
                ${
                  isActive
                    ? "bg-gradient-to-r from-purple-600/80 to-pink-600/80 text-white border border-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.15)]"
                    : "glass text-zinc-400 hover:text-white hover:bg-white/[0.06] border border-white/[0.06] hover:border-white/[0.12]"
                }
              `}
            >
              {tab}
            </button>
          );
        })}
      </motion.div>

      {/* Product Cards Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 md:gap-6"
        >
          {filteredProducts.map((product, i) => (
            <DigitalProductCard
              key={product.id}
              product={product}
              index={i}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Bottom CTA strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-12 md:mt-16"
      >
        <div className="glass rounded-2xl p-6 md:p-8 border border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">
                Precisas de um workflow personalizado?
              </p>
              <p className="text-zinc-500 text-xs">
                Criamos automações à medida para o teu negócio.
              </p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold hover:from-purple-500 hover:to-pink-500 transition-all duration-300 hover:shadow-[0_0_24px_rgba(168,85,247,0.2)] active:scale-[0.98] flex-shrink-0 min-h-[44px]">
            <span>Contactar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}