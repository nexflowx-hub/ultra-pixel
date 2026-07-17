"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Check, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/store/cart";
import { formatPrice, type Product } from "@/data/products";

// ──────────────────────────────────────────────
// Product Card Component — Corsair-inspired hover effects
// ──────────────────────────────────────────────

export default function ProductCard({
  product,
  accentColor = "purple",
  index = 0,
}: {
  product: Product;
  accentColor?: "purple" | "cyan" | "magenta" | "green" | "orange" | "slate";
  index?: number;
}) {
  const { addItem, openCart } = useCartStore();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      slug: product.slug,
      priceEur: product.priceEur,
      image: product.image,
      imageUrl: product.imageUrl,
      isDigital: false,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);

    // Auto-open cart after a brief delay
    setTimeout(() => openCart(), 600);
  };

  const hasDiscount =
    product.originalPriceEur &&
    product.originalPriceEur > product.priceEur;
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.originalPriceEur! - product.priceEur) /
          product.originalPriceEur!) *
          100
      )
    : 0;

  const isDestaque = product.tags.includes("destaque");

  const colorMap = {
    purple: {
      star: "text-purple-400",
      addBtn: "from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500",
      border: "group-hover:border-purple-500/30",
      glow: "group-hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]",
      priceGlow: "group-hover:[text-shadow:0_0_10px_rgba(168,85,247,0.6)]",
      featureBg: "bg-purple-500/20 border-purple-500/20",
    },
    cyan: {
      star: "text-cyan-400",
      addBtn: "from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500",
      border: "group-hover:border-cyan-500/30",
      glow: "group-hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]",
      priceGlow: "group-hover:[text-shadow:0_0_10px_rgba(6,182,212,0.6)]",
      featureBg: "bg-cyan-500/20 border-cyan-500/20",
    },
    magenta: {
      star: "text-pink-400",
      addBtn: "from-pink-600 to-fuchsia-600 hover:from-pink-500 hover:to-fuchsia-500",
      border: "group-hover:border-pink-500/30",
      glow: "group-hover:shadow-[0_0_20px_rgba(236,72,153,0.15)]",
      priceGlow: "group-hover:[text-shadow:0_0_10px_rgba(236,72,153,0.6)]",
      featureBg: "bg-pink-500/20 border-pink-500/20",
    },
    green: {
      star: "text-green-400",
      addBtn: "from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500",
      border: "group-hover:border-green-500/30",
      glow: "group-hover:shadow-[0_0_20px_rgba(34,197,94,0.15)]",
      priceGlow: "group-hover:[text-shadow:0_0_10px_rgba(34,197,94,0.6)]",
      featureBg: "bg-green-500/20 border-green-500/20",
    },
    orange: {
      star: "text-orange-400",
      addBtn: "from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500",
      border: "group-hover:border-orange-500/30",
      glow: "group-hover:shadow-[0_0_20px_rgba(249,115,22,0.15)]",
      priceGlow: "group-hover:[text-shadow:0_0_10px_rgba(249,115,22,0.6)]",
      featureBg: "bg-orange-500/20 border-orange-500/20",
    },
    slate: {
      star: "text-slate-400",
      addBtn: "from-slate-600 to-zinc-600 hover:from-slate-500 hover:to-zinc-500",
      border: "group-hover:border-slate-500/30",
      glow: "group-hover:shadow-[0_0_20px_rgba(100,116,139,0.15)]",
      priceGlow: "group-hover:[text-shadow:0_0_10px_rgba(148,163,184,0.6)]",
      featureBg: "bg-slate-500/20 border-slate-500/20",
    },
  };

  const colors = colorMap[accentColor];

  // Slice first 3 features for the overlay
  const quickFeatures = product.features.slice(0, 3);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      whileHover={{ y: -4 }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
        delay: index * 0.05,
      }}
      className={`group relative flex-shrink-0 w-[180px] sm:w-[220px] md:w-[240px] rounded-2xl glass border border-white/[0.06] ${colors.border} ${colors.glow} overflow-hidden transition-all duration-300`}
    >
      {/* Discount Badge — top-left */}
      {hasDiscount && (
        <div className="absolute top-3 left-3 z-20">
          <Badge className="bg-red-500/90 text-white text-[10px] font-bold px-2 py-0.5 border-0 backdrop-blur-sm leading-tight">
            -{discountPercent}%
          </Badge>
        </div>
      )}

      {/* Destaque Badge — top-right */}
      {isDestaque && (
        <div className="absolute top-3 right-3 z-20">
          <Badge className="bg-amber-500/90 text-white text-[10px] font-bold px-2 py-0.5 border-0 backdrop-blur-sm flex items-center gap-1 leading-tight">
            <span className="text-xs">⭐</span>
            DESTAQUE
          </Badge>
        </div>
      )}

      {/* Product Image */}
      <div className="relative w-full aspect-square overflow-hidden bg-[#0a0a0b]">
        {/* Real product image */}
        {product.imageUrl && (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.12]"
            loading="lazy"
          />
        )}
        {/* Gradient fallback (always renders behind image) */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${product.image} opacity-50 group-hover:opacity-30 transition-opacity duration-300`}
        />

        {/* Brand overlay on image */}
        <div className="absolute bottom-3 left-3 z-10">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-white/60 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-md leading-tight">
            {product.brand}
          </span>
        </div>

        {/* Quick Features overlay — only visible on hover */}
        {quickFeatures.length > 0 && (
          <div className="absolute bottom-12 left-3 right-3 z-10 flex flex-wrap gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            {quickFeatures.map((feature) => (
              <span
                key={feature}
                className={`text-[10px] font-mono text-white/80 ${colors.featureBg} border backdrop-blur-sm px-1.5 py-0.5 rounded-full whitespace-nowrap leading-tight`}
              >
                {feature}
              </span>
            ))}
          </div>
        )}

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/60 to-transparent" />

        {/* Add to Cart button — slides up from bottom on hover */}
        <div className="absolute bottom-0 left-0 right-0 z-20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
          <Button
            onClick={handleAddToCart}
            size="sm"
            className={`w-full rounded-none rounded-t-xl bg-gradient-to-r ${colors.addBtn} text-white text-xs font-semibold h-11 sm:h-10 shadow-[0_-4px_20px_rgba(0,0,0,0.5)] transition-all duration-200 hover:shadow-[0_-4px_24px_rgba(168,85,247,0.3)] active:scale-[0.98]`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5 mr-1.5" />
                Adicionado
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 mr-1.5" />
                Adicionar ao Carrinho
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 pt-3">
        {/* Brand */}
        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider mb-1 leading-tight">
          {product.brand}
        </p>

        {/* Name */}
        <h4 className="text-sm font-medium text-white leading-snug line-clamp-2 mb-2 group-hover:text-white/90 transition-colors min-h-[2.5rem]">
          {product.name}
        </h4>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating)
                    ? colors.star
                    : "text-zinc-700"
                } fill-current`}
              />
            ))}
          </div>
          <span className="text-[10px] text-zinc-600 font-mono leading-tight">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price — with neon glow on hover */}
        <div className="flex items-end gap-2">
          <span
            className={`text-base font-bold text-white transition-all duration-300 ${colors.priceGlow}`}
          >
            {formatPrice(product.priceEur)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-zinc-600 line-through">
              {formatPrice(product.originalPriceEur!)}
            </span>
          )}
        </div>

        {/* Tags */}
        <div className="flex items-center gap-1 mt-2 flex-wrap">
          {product.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-[10px] text-zinc-500 font-mono bg-white/[0.04] px-1.5 py-0.5 rounded leading-tight"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ──────────────────────────────────────────────
// "Ver Tudo" link for mini-store
// ──────────────────────────────────────────────

export function ViewAllLink({ label }: { label: string }) {
  return (
    <button className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-white transition-colors group mt-2 flex-shrink-0">
      <span>Ver todos</span>
      <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
    </button>
  );
}
