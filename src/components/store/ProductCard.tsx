"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Check, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/store/cart";
import { formatPrice, type Product } from "@/data/products";

// ──────────────────────────────────────────────
// Product Card Component
// ──────────────────────────────────────────────

export default function ProductCard({
  product,
  accentColor = "purple",
}: {
  product: Product;
  accentColor?: "purple" | "cyan" | "magenta" | "green" | "orange" | "slate";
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

  const colorMap = {
    purple: {
      star: "text-purple-400",
      addBtn: "from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500",
      border: "group-hover:border-purple-500/30",
      glow: "group-hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]",
    },
    cyan: {
      star: "text-cyan-400",
      addBtn: "from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500",
      border: "group-hover:border-cyan-500/30",
      glow: "group-hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]",
    },
    magenta: {
      star: "text-pink-400",
      addBtn: "from-pink-600 to-fuchsia-600 hover:from-pink-500 hover:to-fuchsia-500",
      border: "group-hover:border-pink-500/30",
      glow: "group-hover:shadow-[0_0_20px_rgba(236,72,153,0.15)]",
    },
    green: {
      star: "text-green-400",
      addBtn: "from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500",
      border: "group-hover:border-green-500/30",
      glow: "group-hover:shadow-[0_0_20px_rgba(34,197,94,0.15)]",
    },
    orange: {
      star: "text-orange-400",
      addBtn: "from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500",
      border: "group-hover:border-orange-500/30",
      glow: "group-hover:shadow-[0_0_20px_rgba(249,115,22,0.15)]",
    },
    slate: {
      star: "text-slate-400",
      addBtn: "from-slate-600 to-zinc-600 hover:from-slate-500 hover:to-zinc-500",
      border: "group-hover:border-slate-500/30",
      glow: "group-hover:shadow-[0_0_20px_rgba(100,116,139,0.15)]",
    },
  };

  const colors = colorMap[accentColor];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`group relative flex-shrink-0 w-[180px] sm:w-[220px] md:w-[240px] rounded-2xl glass border border-white/[0.06] ${colors.border} ${colors.glow} overflow-hidden transition-all duration-300`}
    >
      {/* Discount Badge */}
      {hasDiscount && (
        <div className="absolute top-3 left-3 z-20">
          <Badge className="bg-red-500/90 text-white text-[10px] font-bold px-2 py-0.5 border-0 backdrop-blur-sm">
            -{discountPercent}%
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
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        )}
        {/* Gradient fallback (always renders behind image) */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${product.image} opacity-50 group-hover:opacity-30 transition-opacity duration-300`}
        />
        {/* Brand overlay on image */}
        <div className="absolute bottom-3 left-3 z-10">
          <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-white/60 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-md">
            {product.brand}
          </span>
        </div>
        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0a0a0b] to-transparent" />

        {/* Add to cart button overlay on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Button
            onClick={handleAddToCart}
            size="sm"
            className={`bg-gradient-to-r ${colors.addBtn} text-white rounded-xl shadow-lg transition-all duration-300 hover:scale-105 active:scale-95`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4 mr-1" />
                Adicionado
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 mr-1" />
                Adicionar
              </>
            )}
          </Button>
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="p-4 pt-3">
        {/* Brand */}
        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider mb-1">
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
          <span className="text-[10px] text-zinc-600 font-mono">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-end gap-2">
          <span className="text-base font-bold text-white">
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
              className="text-[9px] text-zinc-500 font-mono bg-white/[0.04] px-1.5 py-0.5 rounded"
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
