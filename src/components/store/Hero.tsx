'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { productsByCategory, formatPrice } from '@/data/products'

// ──────────────────────────────────────────────
// Featured gaming products for the showcase
// ──────────────────────────────────────────────

const showcaseProducts = productsByCategory.gaming
  .filter((p) => p.tags.includes('destaque'))
  .slice(0, 3)

// Per-product accent glow colors
const productGlowColors: Record<string, string> = {
  'gam-001': 'rgba(168, 85, 247, 0.25)',   // purple — DualSense
  'gam-003': 'rgba(239, 68, 68, 0.25)',     // red — HyperX
  'gam-005': 'rgba(124, 58, 237, 0.25)',    // violet — PS5 Pro
}

const productGlowBoxShadows: Record<string, string> = {
  'gam-001': '0 0 80px rgba(168, 85, 247, 0.15), 0 0 160px rgba(168, 85, 247, 0.08)',
  'gam-003': '0 0 80px rgba(239, 68, 68, 0.15), 0 0 160px rgba(239, 68, 68, 0.08)',
  'gam-005': '0 0 80px rgba(124, 58, 237, 0.15), 0 0 160px rgba(124, 58, 237, 0.08)',
}

// ──────────────────────────────────────────────
// CSS Keyframes
// ──────────────────────────────────────────────

const heroKeyframes = `
@keyframes particleDrift {
  0% {
    transform: translateY(0) translateX(0);
    opacity: 0;
  }
  10% {
    opacity: 0.8;
  }
  90% {
    opacity: 0.8;
  }
  100% {
    transform: translateY(-120vh) translateX(20px);
    opacity: 0;
  }
}

@keyframes ambientPulse1 {
  0%, 100% { opacity: 0.15; transform: scale(1); }
  50% { opacity: 0.3; transform: scale(1.1); }
}

@keyframes ambientPulse2 {
  0%, 100% { opacity: 0.1; transform: scale(1); }
  50% { opacity: 0.25; transform: scale(1.15); }
}

@keyframes meshScroll {
  0% { transform: translate(0, 0); }
  100% { transform: translate(60px, 60px); }
}

@keyframes meshScrollSlow {
  0% { transform: translate(0, 0); }
  100% { transform: translate(-40px, -40px); }
}
`

// ──────────────────────────────────────────────
// Animation Variants (Framer Motion — entrance)
// ──────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
}

// Product crossfade variants
const productVariants = {
  enter: { opacity: 0, y: 20, scale: 0.97 },
  center: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -20, scale: 0.97 },
}

// ──────────────────────────────────────────────
// Data
// ──────────────────────────────────────────────

const stats = [
  { value: '+2.500', label: 'Produtos' },
  { value: 'Envio', label: '24h' },
  { value: 'Garantia', label: '3 Anos' },
]

const categoryBadges = [
  { icon: '🎮', label: 'Gaming' },
  { icon: '💻', label: 'PC Store' },
  { icon: '🎧', label: 'Periféricos' },
]

// Generate 24 particles with random positions and animation durations
const particles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 4.2 + 1) % 100}%`,
  size: Math.random() * 3 + 1.5,
  duration: Math.random() * 12 + 10,
  delay: Math.random() * 15,
  color:
    i % 4 === 0
      ? 'rgba(168,85,247,0.6)'
      : i % 4 === 1
        ? 'rgba(6,182,212,0.5)'
        : i % 4 === 2
          ? 'rgba(236,72,153,0.4)'
          : 'rgba(255,255,255,0.3)',
}))

// ──────────────────────────────────────────────
// Mesh Grid Background Pattern
// ──────────────────────────────────────────────

function TechMeshBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.04]">
      {/* Primary mesh grid — scrolling slowly */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(168,85,247,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          animation: 'meshScroll 20s linear infinite',
        }}
      />
      {/* Secondary mesh grid — counter-scrolling */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          animation: 'meshScrollSlow 30s linear infinite',
        }}
      />
      {/* Diagonal accent lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, transparent, transparent 120px, rgba(168,85,247,0.15) 120px, rgba(168,85,247,0.15) 121px)',
        }}
      />
    </div>
  )
}

// ──────────────────────────────────────────────
// Rotating Product Showcase (Right Column)
// ──────────────────────────────────────────────

function ProductShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const isPausedRef = useRef(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startRotation = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      if (!isPausedRef.current) {
        setActiveIndex((prev) => (prev + 1) % showcaseProducts.length)
      }
    }, 5000)
  }, [])

  useEffect(() => {
    startRotation()
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [startRotation])

  const handleDotClick = (index: number) => {
    setActiveIndex(index)
    // Reset the timer when manually switching
    startRotation()
  }

  const handleMouseEnter = () => {
    isPausedRef.current = true
  }

  const handleMouseLeave = () => {
    isPausedRef.current = false
  }

  const currentProduct = showcaseProducts[activeIndex]

  return (
    <div
      className="relative w-full flex flex-col items-center justify-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient glow behind the showcase */}
      <div
        className="absolute pointer-events-none transition-all duration-1000 ease-in-out"
        style={{
          top: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '120%',
          height: '120%',
          background: `radial-gradient(circle, ${productGlowColors[currentProduct.id] ?? 'rgba(168,85,247,0.2)'} 0%, transparent 70%)`,
          filter: 'blur(60px)',
        }}
      />

      {/* Product card container */}
      <div className="relative w-full max-w-[340px] lg:max-w-[380px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProduct.id}
            variants={productVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            {/* Product image card */}
            <div
              className="relative w-full aspect-square rounded-3xl overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(20px)',
                boxShadow: productGlowBoxShadows[currentProduct.id] ?? productGlowBoxShadows['gam-001'],
              }}
            >
              {/* Inner glow at top of card */}
              <div
                className="absolute top-0 left-0 right-0 h-1/3 pointer-events-none transition-all duration-1000"
                style={{
                  background: `radial-gradient(ellipse at 50% 0%, ${productGlowColors[currentProduct.id] ?? 'rgba(168,85,247,0.2)'} 0%, transparent 70%)`,
                }}
              />

              {/* Product image */}
              <div className="relative w-full h-full flex items-center justify-center p-8">
                <Image
                  src={currentProduct.imageUrl}
                  alt={currentProduct.name}
                  width={320}
                  height={320}
                  className="relative z-10 object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-105"
                  style={{
                    filter: 'brightness(1.1) contrast(1.05)',
                  }}
                />
              </div>

              {/* Corner accents — Corsair tech feel */}
              <div className="absolute top-3 left-3 w-8 h-8 border-t border-l border-neon-purple/20 rounded-tl-xl" />
              <div className="absolute top-3 right-3 w-8 h-8 border-t border-r border-neon-cyan/20 rounded-tr-xl" />
              <div className="absolute bottom-3 left-3 w-8 h-8 border-b border-l border-neon-magenta/20 rounded-bl-xl" />
              <div className="absolute bottom-3 right-3 w-8 h-8 border-b border-r border-neon-cyan/20 rounded-br-xl" />

              {/* Brand badge — top-right overlay */}
              <div className="absolute top-4 right-4 z-20">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider glass text-zinc-300">
                  {currentProduct.brand}
                </span>
              </div>
            </div>

            {/* Product info below card */}
            <div className="w-full mt-5 flex flex-col items-center gap-2">
              {/* Product name */}
              <h3 className="text-white font-semibold text-base lg:text-lg text-center leading-snug max-w-[300px]">
                {currentProduct.name}
              </h3>

              {/* Price with gradient */}
              <div className="flex items-center gap-3">
                <span className="text-gradient-ultra font-bold text-xl lg:text-2xl">
                  {formatPrice(currentProduct.priceEur)}
                </span>
                {currentProduct.originalPriceEur && (
                  <span className="text-zinc-600 text-sm line-through">
                    {formatPrice(currentProduct.originalPriceEur)}
                  </span>
                )}
              </div>

              {/* Star rating */}
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-3.5 h-3.5"
                    viewBox="0 0 20 20"
                    fill={i < Math.round(currentProduct.rating) ? '#a855f7' : 'none'}
                    stroke={i < Math.round(currentProduct.rating) ? '#a855f7' : '#52525b'}
                    strokeWidth="1.5"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                  </svg>
                ))}
                <span className="text-zinc-500 text-xs ml-1">({currentProduct.reviewCount})</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-2.5 mt-6">
          {showcaseProducts.map((product, i) => (
            <button
              key={product.id}
              onClick={() => handleDotClick(i)}
              className="relative transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-purple rounded-full min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label={`Show ${product.name}`}
            >
              <div
                className="rounded-full transition-all duration-500"
                style={{
                  width: i === activeIndex ? '28px' : '8px',
                  height: '8px',
                  background:
                    i === activeIndex
                      ? `linear-gradient(90deg, ${productGlowColors[product.id] ?? 'rgba(168,85,247,0.6)'}, rgba(6,182,212,0.5))`
                      : 'rgba(255,255,255,0.15)',
                  boxShadow:
                    i === activeIndex
                      ? `0 0 12px ${productGlowColors[product.id] ?? 'rgba(168,85,247,0.3)'}`
                      : 'none',
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ──────────────────────────────────────────────
// Mobile Product Strip (compact horizontal view)
// ──────────────────────────────────────────────

function MobileProductStrip() {
  return (
    <div className="mt-8 lg:hidden">
      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 px-1">
        {showcaseProducts.map((product) => (
          <div
            key={product.id}
            className="flex-shrink-0 w-[140px] rounded-2xl p-3 flex flex-col items-center gap-2"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <div className="relative w-24 h-24 rounded-xl overflow-hidden">
              <Image
                src={product.imageUrl}
                alt={product.name}
                width={96}
                height={96}
                className="object-cover"
              />
            </div>
            <span className="text-zinc-400 text-xs text-center leading-tight line-clamp-2">
              {product.name}
            </span>
            <span className="text-gradient-ultra font-bold text-sm">
              {formatPrice(product.priceEur)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ──────────────────────────────────────────────
// Main Hero Component
// ──────────────────────────────────────────────

export default function Hero() {
  return (
    <>
      {/* CSS Keyframes */}
      <style dangerouslySetInnerHTML={{ __html: heroKeyframes }} />

      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* ── Background: Hero image ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'url(/images/hero/hero-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.15,
          }}
        />

        {/* ── Dramatic gradient overlay ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, #050505 0%, rgba(5,5,5,0.7) 30%, rgba(5,5,5,0.4) 60%, #050505 100%)',
          }}
        />

        {/* ── Side vignette for depth ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 30% 50%, transparent 40%, rgba(5,5,5,0.6) 100%)',
          }}
        />

        {/* ── Tech mesh grid background ── */}
        <TechMeshBackground />

        {/* ── Animated particle field ── */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {particles.map((p) => (
            <div
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: p.left,
                bottom: '-5px',
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                animation: `particleDrift ${p.duration}s linear infinite ${p.delay}s`,
              }}
            />
          ))}
        </div>

        {/* ── Large blurred gradient orb behind text ── */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{
            top: '10%',
            left: '0%',
            width: '600px',
            height: '600px',
            background:
              'radial-gradient(circle, rgba(168,85,247,0.12) 0%, rgba(236,72,153,0.06) 40%, rgba(6,182,212,0.04) 60%, transparent 70%)',
            filter: 'blur(100px)',
          }}
        />

        {/* ── Secondary accent orb behind product showcase ── */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{
            top: '20%',
            right: '5%',
            width: '400px',
            height: '400px',
            background:
              'radial-gradient(circle, rgba(6,182,212,0.08) 0%, rgba(168,85,247,0.05) 50%, transparent 70%)',
            filter: 'blur(80px)',
            animation: 'ambientPulse2 8s ease-in-out infinite 2s',
          }}
        />

        {/* ── Main content ── */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-center">
            {/* ── Left Column — Text Content (60% = 3/5) ── */}
            <motion.div
              className="lg:col-span-3 flex flex-col gap-6 md:gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Badge pill */}
              <motion.div variants={itemVariants}>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-zinc-300 font-medium">
                  <Sparkles className="w-4 h-4 text-neon-purple" />
                  Novidades da Temporada
                </span>
              </motion.div>

              {/* Title */}
              <motion.h1
                variants={itemVariants}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight"
              >
                <span className="text-gradient-ultra">
                  O Teu Ecossistema Tecnológico Definitivo.
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed"
              >
                Descobre consolas, periféricos de elite, gadgets disruptivos e tudo
                o que precisas para elevar o teu setup ao próximo nível.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap gap-4"
              >
                <Button
                  size="lg"
                  className="relative group bg-gradient-to-r from-neon-purple to-neon-magenta hover:from-neon-purple/90 hover:to-neon-magenta/90 text-white font-semibold px-8 py-6 text-base rounded-xl transition-transform duration-300 hover:scale-105 shadow-lg shadow-neon-purple/20 hover:shadow-neon-purple/30"
                >
                  Explorar Store
                  <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="glass hover:bg-white/[0.06] text-zinc-300 hover:text-white font-semibold px-8 py-6 text-base rounded-xl transition-all duration-300"
                  style={{ borderWidth: '1px' }}
                >
                  Saiba Mais
                </Button>
              </motion.div>

              {/* Category badges row */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap items-center gap-2 mt-1"
              >
                {categoryBadges.map((badge) => (
                  <span
                    key={badge.label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-1 rounded-full text-xs font-medium text-zinc-400 bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] hover:text-zinc-300 transition-colors duration-300 cursor-default min-h-[32px] sm:min-h-[28px]"
                  >
                    <span className="text-sm">{badge.icon}</span>
                    {badge.label}
                  </span>
                ))}
              </motion.div>

              {/* Stats row */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap items-center gap-6 md:gap-10 pt-4"
              >
                {stats.map((stat, index) => (
                  <div key={index} className="flex flex-col gap-1">
                    <span className="text-sm font-mono text-white font-semibold tracking-wide">
                      {stat.value}
                    </span>
                    <span className="text-xs text-zinc-500">{stat.label}</span>
                  </div>
                ))}
                <div className="hidden md:block w-px h-8 bg-zinc-800" />
              </motion.div>

              {/* Mobile product strip */}
              <MobileProductStrip />
            </motion.div>

            {/* ── Right Column — Product Showcase (40% = 2/5) ── */}
            <motion.div
              className="lg:col-span-2 hidden lg:flex justify-center items-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            >
              <ProductShowcase />
            </motion.div>
          </div>
        </div>

        {/* ── Bottom gradient fade ── */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none z-10" />
      </section>
    </>
  )
}
