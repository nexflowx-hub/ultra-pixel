"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Gamepad2,
  Monitor,
  Plane,
  Sparkles,
  Briefcase,
  Gift,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/store/ProductCard";
import { productsByCategory, type CategorySlug, formatPrice } from "@/data/products";

// ──────────────────────────────────────────────
// Category config
// ──────────────────────────────────────────────

interface CategoryConfig {
  icon: LucideIcon;
  title: string;
  description: string;
  categorySlug: CategorySlug;
  badge?: string;
  badgeAccent?: "default" | "coming-soon";
  accentGradient: string;
  iconBg: string;
  iconColor: string;
  orbColor: string;
  orbHoverColor: string;
  borderHoverColor: string;
  spanLarge?: boolean;
  dimmed?: boolean;
  accentColor: "purple" | "cyan" | "magenta" | "green" | "orange" | "slate";
}

const categories: CategoryConfig[] = [
  {
    icon: Gamepad2,
    title: "Gaming",
    description: "Consolas, Acessórios, Jogos",
    categorySlug: "gaming",
    badge: "+450 produtos",
    accentGradient: "from-purple-500 to-pink-500",
    iconBg: "bg-purple-500/10",
    iconColor: "text-purple-400",
    orbColor: "bg-purple-500/20",
    orbHoverColor: "group-hover:bg-purple-500/30",
    borderHoverColor: "group-hover:border-purple-500/30",
    spanLarge: true,
    accentColor: "purple",
  },
  {
    icon: Monitor,
    title: "PC Store",
    description: "Notebooks, Computadores e Periféricos de Elite",
    categorySlug: "pc-store",
    badge: "+320 produtos",
    accentGradient: "from-cyan-500 to-blue-500",
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
    orbColor: "bg-cyan-500/20",
    orbHoverColor: "group-hover:bg-cyan-500/30",
    borderHoverColor: "group-hover:border-cyan-500/30",
    spanLarge: true,
    accentColor: "cyan",
  },
  {
    icon: Plane,
    title: "Travel Tech",
    description: "Acessórios para Nómadas Digitais",
    categorySlug: "travel-tech",
    accentGradient: "from-slate-400 to-cyan-500",
    iconBg: "bg-slate-500/10",
    iconColor: "text-slate-400",
    orbColor: "bg-slate-500/15",
    orbHoverColor: "group-hover:bg-cyan-500/25",
    borderHoverColor: "group-hover:border-cyan-500/25",
    accentColor: "slate",
  },
  {
    icon: Sparkles,
    title: "Vibe Tech",
    description: "Gadgets Digitais Disruptivos",
    categorySlug: "vibe-tech",
    accentGradient: "from-magenta-500 to-pink-500",
    iconBg: "bg-pink-500/10",
    iconColor: "text-pink-400",
    orbColor: "bg-pink-500/15",
    orbHoverColor: "group-hover:bg-pink-500/30",
    borderHoverColor: "group-hover:border-pink-500/30",
    accentColor: "magenta",
  },
  {
    icon: Briefcase,
    title: "Office",
    description: "Papelaria Premium e Organização",
    categorySlug: "office",
    accentGradient: "from-green-500 to-emerald-500",
    iconBg: "bg-green-500/10",
    iconColor: "text-green-400",
    orbColor: "bg-green-500/15",
    orbHoverColor: "group-hover:bg-green-500/30",
    borderHoverColor: "group-hover:border-green-500/30",
    accentColor: "green",
  },
  {
    icon: Gift,
    title: "Gift Cards",
    description: "Steam, PSN, Xbox e mais",
    categorySlug: "gift-cards",
    badgeAccent: "coming-soon",
    accentGradient: "from-orange-500 to-amber-500",
    iconBg: "bg-orange-500/10",
    iconColor: "text-orange-400",
    orbColor: "bg-orange-500/15",
    orbHoverColor: "group-hover:bg-orange-500/30",
    borderHoverColor: "group-hover:border-orange-500/30",
    dimmed: true,
    accentColor: "orange",
  },
];

// ──────────────────────────────────────────────
// Mini Store — Category Card with Product Carousel
// ──────────────────────────────────────────────

function MiniStore({ config }: { config: CategoryConfig }) {
  const IconComponent = config.icon;
  const scrollRef = useRef<HTMLDivElement>(null);
  const products = productsByCategory[config.categorySlug];

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 260;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  // Calculate min and max prices for the category
  const minPrice = Math.min(...products.map((p) => p.priceEur));
  const maxPrice = Math.max(...products.map((p) => p.priceEur));
  const featuredCount = products.filter((p) => p.tags.includes("destaque")).length;

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`glass rounded-3xl group cursor-pointer relative overflow-hidden
        border border-white/[0.06]
        ${config.borderHoverColor}
        transition-all duration-300
        ${config.spanLarge ? "lg:col-span-2" : ""}
        ${config.dimmed ? "opacity-80" : ""}`}
    >
      {/* Background gradient orb */}
      <div
        className={`absolute top-0 right-0 w-40 h-40 ${config.orbColor} rounded-full blur-3xl ${config.orbHoverColor} transition-colors duration-300`}
      />

      {/* Gradient accent line at top */}
      <div
        className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r ${config.accentGradient} opacity-20 group-hover:opacity-50 transition-opacity duration-300`}
      />

      <div className="relative z-10">
        {/* ── Category Header ── */}
        <div className="flex items-center justify-between p-4 pb-2 sm:p-6 sm:pb-3 md:p-8 md:pb-4">
          <div className="flex items-center gap-2 sm:gap-4">
            <motion.div
              whileHover={{ rotate: -8, scale: 1.1 }}
              transition={{ duration: 0.3 }}
              className={`w-12 h-12 rounded-2xl ${config.iconBg} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}
            >
              <IconComponent className={`w-6 h-6 ${config.iconColor}`} />
            </motion.div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className="text-lg font-semibold text-white">
                  {config.title}
                </h3>
                {config.badgeAccent === "coming-soon" ? (
                  <motion.span
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-mono font-semibold tracking-wider text-white bg-gradient-to-r from-orange-500 to-amber-500"
                  >
                    EM BREVE
                  </motion.span>
                ) : null}
              </div>
              <p className="text-zinc-500 text-xs">{config.description}</p>
            </div>
          </div>

          {/* Right side: badge + price range */}
          <div className="hidden sm:flex flex-col items-end gap-1">
            {config.badge ? (
              <Badge
                variant="secondary"
                className="font-mono text-[10px] bg-white/[0.06] text-zinc-400 border border-white/[0.08]"
              >
                {config.badge}
              </Badge>
            ) : null}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-zinc-600">
                {featuredCount} destaque{featuredCount !== 1 ? "s" : ""}
              </span>
              <span className="text-[10px] font-mono text-zinc-700">|</span>
              <span className="text-[10px] font-mono text-zinc-600">
                {formatPrice(minPrice)} – {formatPrice(maxPrice)}
              </span>
            </div>
          </div>
        </div>

        {/* ── Product Carousel ── */}
        <div className="relative px-4 pb-4 sm:px-6 sm:pb-6 md:px-8 md:pb-8">
          {/* Scroll buttons */}
          {!config.dimmed && (
            <>
              <button
                onClick={() => scroll("left")}
                className="absolute left-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-zinc-900/90 border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all opacity-0 group-hover:opacity-100 duration-300 backdrop-blur-sm"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scroll("right")}
                className="absolute right-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-zinc-900/90 border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all opacity-0 group-hover:opacity-100 duration-300 backdrop-blur-sm"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Scrollable product list */}
          <div
            ref={scrollRef}
            className="flex gap-3 sm:gap-4 overflow-x-auto scrollbar-hide -mx-1 px-1 py-1 snap-x snap-mandatory"
          >
            {products.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                accentColor={config.accentColor}
                index={i}
              />
            ))}
          </div>

          {/* Bottom: Quick add info for gift cards */}
          {config.dimmed && (
            <div className="mt-2 pt-4 border-t border-white/[0.04]">
              <p className="text-xs text-zinc-600 text-center">
                Os gift cards serão disponibilizados em breve. Fica atento!
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ──────────────────────────────────────────────
// Featured Products Strip (above the grid)
// ──────────────────────────────────────────────

function FeaturedStrip() {
  const featuredProducts = productsByCategory.gaming
    .filter((p) => p.tags.includes("destaque"))
    .slice(0, 4);

  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-4">
        <Sparkles className="w-4 h-4 text-neon-purple" />
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
          Destaques da Semana
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-white/[0.06] to-transparent" />
      </div>
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
        {featuredProducts.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <ProductCard product={product} accentColor="purple" index={i} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// Main BentoGrid Component
// ──────────────────────────────────────────────

export default function BentoGrid() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-6 lg:px-8 w-full max-w-[1400px] mx-auto overflow-hidden">
      {/* Section header */}
      <div className="mb-10 md:mb-14">
        <span className="block text-zinc-500 font-mono text-sm tracking-widest mb-3">
          CATEGORIAS
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Explora o Nosso Universo
        </h2>
        <p className="text-zinc-500 text-sm max-w-xl">
          Mini-lojas temáticas com os melhores produtos de tecnologia. Adiciona
          ao carrinho diretamente e finaliza a compra em segundos.
        </p>
        {/* Gradient line separator */}
        <div className="h-px w-24 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 opacity-60 mt-4" />
      </div>

      {/* Featured strip */}
      <FeaturedStrip />

      {/* Bento grid of mini-stores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {categories.map((config) => (
          <MiniStore key={config.categorySlug} config={config} />
        ))}
      </div>
    </section>
  );
}
