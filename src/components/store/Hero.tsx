'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

// ──────────────────────────────────────────────
// CSS Keyframes for continuous animations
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

@keyframes ringRotateY {
  0% { transform: rotateY(0deg) rotateX(15deg); }
  100% { transform: rotateY(360deg) rotateX(15deg); }
}

@keyframes orbitSlow {
  0% { transform: rotate(0deg) translateX(90px) rotate(0deg); }
  100% { transform: rotate(360deg) translateX(90px) rotate(-360deg); }
}

@keyframes orbitMedium {
  0% { transform: rotate(0deg) translateX(70px) rotate(0deg); }
  100% { transform: rotate(360deg) translateX(70px) rotate(-360deg); }
}

@keyframes orbitFast {
  0% { transform: rotate(0deg) translateX(55px) rotate(0deg); }
  100% { transform: rotate(360deg) translateX(55px) rotate(-360deg); }
}

@keyframes pulseGlow {
  0%, 100% {
    background: radial-gradient(circle, rgba(168,85,247,0.8) 0%, rgba(168,85,247,0.2) 50%, transparent 70%);
    transform: scale(1);
  }
  50% {
    background: radial-gradient(circle, rgba(6,182,212,0.8) 0%, rgba(6,182,212,0.2) 50%, transparent 70%);
    transform: scale(1.3);
  }
}

@keyframes scanLine {
  0% { top: -10%; opacity: 0; }
  5% { opacity: 1; }
  95% { opacity: 1; }
  100% { top: 110%; opacity: 0; }
}

@keyframes ambientPulse1 {
  0%, 100% { opacity: 0.15; transform: scale(1); }
  50% { opacity: 0.3; transform: scale(1.1); }
}

@keyframes ambientPulse2 {
  0%, 100% { opacity: 0.1; transform: scale(1); }
  50% { opacity: 0.25; transform: scale(1.15); }
}

@keyframes neonOrbit1 {
  0% { transform: rotate(0deg) translateX(200px) rotate(0deg); }
  100% { transform: rotate(360deg) translateX(200px) rotate(-360deg); }
}

@keyframes neonOrbit2 {
  0% { transform: rotate(120deg) translateX(195px) rotate(-120deg); }
  100% { transform: rotate(480deg) translateX(195px) rotate(-480deg); }
}

@keyframes neonOrbit3 {
  0% { transform: rotate(240deg) translateX(210px) rotate(-240deg); }
  100% { transform: rotate(600deg) translateX(210px) rotate(-600deg); }
}

@keyframes neonOrbit4 {
  0% { transform: rotate(60deg) translateX(185px) rotate(-60deg); }
  100% { transform: rotate(420deg) translateX(185px) rotate(-420deg); }
}

@keyframes gridFloor {
  0% { opacity: 0.15; }
  50% { opacity: 0.25; }
  100% { opacity: 0.15; }
}
`

// ──────────────────────────────────────────────
// Animation Variants (Framer Motion — entrance only)
// ──────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

// ──────────────────────────────────────────────
// Data
// ──────────────────────────────────────────────

const stats = [
  { value: '+2.500', label: 'Produtos' },
  { value: 'Envio', label: '24h' },
  { value: 'Garantia', label: '3 Anos' },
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

// Surrounding neon dots for the holographic card
const neonDots = [
  { color: '#a855f7', size: 6, orbit: 'neonOrbit1', duration: 18 },
  { color: '#06b6d4', size: 5, orbit: 'neonOrbit2', duration: 22 },
  { color: '#ec4899', size: 4, orbit: 'neonOrbit3', duration: 25 },
  { color: '#f97316', size: 5, orbit: 'neonOrbit4', duration: 20 },
  { color: '#22c55e', size: 4, orbit: 'neonOrbit1', duration: 28 },
  { color: '#a855f7', size: 3, orbit: 'neonOrbit3', duration: 16 },
  { color: '#06b6d4', size: 4, orbit: 'neonOrbit2', duration: 24 },
  { color: '#ec4899', size: 3, orbit: 'neonOrbit4', duration: 30 },
  { color: '#f97316', size: 3, orbit: 'neonOrbit1', duration: 21 },
  { color: '#22c55e', size: 4, orbit: 'neonOrbit3', duration: 19 },
]

// ──────────────────────────────────────────────
// Holographic Product Showcase Component
// ──────────────────────────────────────────────

function HolographicShowcase() {
  return (
    <div className="relative flex items-center justify-center w-full aspect-square max-w-[380px] mx-auto">
      {/* Ambient glow circles behind card */}
      <div
        className="absolute w-[140%] h-[140%] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.2) 0%, rgba(6,182,212,0.1) 40%, transparent 70%)',
          animation: 'ambientPulse1 6s ease-in-out infinite',
        }}
      />
      <div
        className="absolute w-[120%] h-[120%] rounded-full pointer-events-none -top-[10%] -left-[5%]"
        style={{
          background: 'radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 60%)',
          animation: 'ambientPulse2 8s ease-in-out infinite 2s',
        }}
      />
      <div
        className="absolute w-[110%] h-[110%] rounded-full pointer-events-none -bottom-[5%] -right-[5%]"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 55%)',
          animation: 'ambientPulse1 7s ease-in-out infinite 4s',
        }}
      />

      {/* Surrounding neon orbit dots */}
      {neonDots.map((dot, i) => (
        <div
          key={`neon-${i}`}
          className="absolute rounded-full"
          style={{
            width: dot.size,
            height: dot.size,
            backgroundColor: dot.color,
            boxShadow: `0 0 ${dot.size * 3}px ${dot.color}`,
            animation: `${dot.orbit} ${dot.duration}s linear infinite ${i * 1.5}s`,
            left: '50%',
            top: '50%',
            marginLeft: -(dot.size / 2),
            marginTop: -(dot.size / 2),
          }}
        />
      ))}

      {/* Central glass viewport card */}
      <div
        className="relative w-full h-full rounded-3xl overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(168,85,247,0.08) 0%, rgba(6,182,212,0.04) 50%, rgba(255,255,255,0.02) 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: `
            0 0 60px rgba(168,85,247,0.1),
            0 0 120px rgba(6,182,212,0.05),
            inset 0 0 80px rgba(168,85,247,0.03)
          `,
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Holographic grid floor */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[55%] pointer-events-none"
          style={{ animation: 'gridFloor 4s ease-in-out infinite' }}
        >
          {/* Perspective grid lines - horizontal */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div
              key={`gh-${i}`}
              className="absolute left-0 right-0"
              style={{
                bottom: `${i * 7}%`,
                height: '1px',
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(168,85,247,0.25) 20%, rgba(6,182,212,0.2) 80%, transparent 100%)',
                transform: `perspective(300px) rotateX(${i * 3 + 10}deg)`,
                transformOrigin: 'bottom center',
              }}
            />
          ))}
          {/* Vertical grid lines */}
          {[15, 30, 45, 55, 70, 85].map((left) => (
            <div
              key={`gv-${left}`}
              className="absolute bottom-0 h-full"
              style={{
                left: `${left}%`,
                width: '1px',
                background:
                  'linear-gradient(180deg, transparent 0%, rgba(168,85,247,0.2) 40%, rgba(6,182,212,0.15) 100%)',
              }}
            />
          ))}
        </div>

        {/* 3D Rotating Ring */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] md:w-[200px] md:h-[200px] pointer-events-none"
          style={{
            perspective: '1000px',
          }}
        >
          <div
            className="w-full h-full rounded-full border-2"
            style={{
              borderColor: 'rgba(168,85,247,0.25)',
              boxShadow: '0 0 20px rgba(168,85,247,0.1), inset 0 0 20px rgba(168,85,247,0.05)',
              animation: 'ringRotateY 12s linear infinite',
              transformStyle: 'preserve-3d',
            }}
          />
          {/* Second ring - offset */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140px] h-[140px] md:w-[160px] md:h-[160px] rounded-full border"
            style={{
              borderColor: 'rgba(6,182,212,0.15)',
              boxShadow: '0 0 15px rgba(6,182,212,0.08)',
              animation: 'ringRotateY 12s linear infinite reverse',
              transformStyle: 'preserve-3d',
            }}
          />
        </div>

        {/* Floating product silhouettes orbiting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0">
          {/* Orbit 1 - Slow (purple card) */}
          <div
            className="absolute"
            style={{
              animation: 'orbitSlow 15s linear infinite',
              transformOrigin: '0 0',
            }}
          >
            <div
              className="w-12 h-12 md:w-14 md:h-14 rounded-xl"
              style={{
                background: 'linear-gradient(135deg, rgba(168,85,247,0.15) 0%, rgba(168,85,247,0.05) 100%)',
                border: '1px solid rgba(168,85,247,0.3)',
                marginLeft: '-24px',
                marginTop: '-24px',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 0 15px rgba(168,85,247,0.15)',
              }}
            />
          </div>

          {/* Orbit 2 - Medium (cyan card) */}
          <div
            className="absolute"
            style={{
              animation: 'orbitMedium 10s linear infinite 3s',
              transformOrigin: '0 0',
            }}
          >
            <div
              className="w-10 h-10 md:w-12 md:h-12 rounded-lg"
              style={{
                background: 'linear-gradient(135deg, rgba(6,182,212,0.15) 0%, rgba(6,182,212,0.05) 100%)',
                border: '1px solid rgba(6,182,212,0.3)',
                marginLeft: '-20px',
                marginTop: '-20px',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 0 15px rgba(6,182,212,0.15)',
              }}
            />
          </div>

          {/* Orbit 3 - Fast (pink card) */}
          <div
            className="absolute"
            style={{
              animation: 'orbitFast 8s linear infinite 1s',
              transformOrigin: '0 0',
            }}
          >
            <div
              className="w-8 h-8 md:w-10 md:h-10 rounded-lg"
              style={{
                background: 'linear-gradient(135deg, rgba(236,72,153,0.15) 0%, rgba(236,72,153,0.05) 100%)',
                border: '1px solid rgba(236,72,153,0.3)',
                marginLeft: '-16px',
                marginTop: '-16px',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 0 15px rgba(236,72,153,0.15)',
              }}
            />
          </div>
        </div>

        {/* Center pulsing glow dot */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div
            className="w-6 h-6 rounded-full"
            style={{
              animation: 'pulseGlow 3s ease-in-out infinite',
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/90"
            style={{
              boxShadow: '0 0 10px rgba(255,255,255,0.6)',
            }}
          />
        </div>

        {/* Scan line effect */}
        <div
          className="absolute left-0 right-0 h-[2px] pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(168,85,247,0.6) 20%, rgba(6,182,212,0.8) 50%, rgba(168,85,247,0.6) 80%, transparent 100%)',
            boxShadow: '0 0 20px rgba(6,182,212,0.3), 0 0 40px rgba(168,85,247,0.15)',
            animation: 'scanLine 3s ease-in-out infinite',
          }}
        />

        {/* Corner accents */}
        <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-neon-purple/30 rounded-tl-lg" />
        <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-neon-cyan/30 rounded-tr-lg" />
        <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-neon-magenta/30 rounded-bl-lg" />
        <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-neon-orange/30 rounded-br-lg" />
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
            opacity: 0.2,
          }}
        />

        {/* ── Gradient overlay from top ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, #050505 0%, transparent 50%, rgba(5,5,5,0.6) 100%)',
          }}
        />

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
            top: '15%',
            left: '5%',
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, rgba(6,182,212,0.08) 50%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />

        {/* ── Main content ── */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 items-center">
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
            </motion.div>

            {/* ── Right Column — Holographic Showcase (40% = 2/5) ── */}
            <motion.div
              className="lg:col-span-2 hidden md:flex justify-center items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            >
              <HolographicShowcase />
            </motion.div>
          </div>
        </div>

        {/* ── Bottom gradient fade ── */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none z-10" />
      </section>
    </>
  )
}
