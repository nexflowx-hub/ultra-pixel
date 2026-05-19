'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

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

const stats = [
  { value: '+2.500', label: 'Produtos' },
  { value: 'Envio', label: '24h' },
  { value: 'Garantia', label: '3 Anos' },
]

function GeometricHeroArt() {
  return (
    <div className="relative flex items-center justify-center w-full aspect-square max-w-[400px] mx-auto">
      {/* Ambient gradient orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] rounded-full opacity-40 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.4) 0%, rgba(236,72,153,0.25) 40%, transparent 70%)',
        }}
      />

      {/* Main floating cube */}
      <motion.div
        className="relative w-[75%] h-[75%] rounded-3xl glass overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, rgba(168,85,247,0.12) 0%, rgba(6,182,212,0.06) 50%, transparent 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: `
            0 0 60px rgba(168,85,247,0.15),
            0 0 120px rgba(236,72,153,0.08),
            0 0 180px rgba(6,182,212,0.05),
            0 0 240px rgba(249,115,22,0.04),
            inset 0 0 60px rgba(168,85,247,0.05)
          `,
        }}
        animate={{ y: [0, -20, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Wireframe grid pattern inside */}
        <div className="absolute inset-0 opacity-20">
          {/* Horizontal lines */}
          {[25, 50, 75].map((top) => (
            <div
              key={`h-${top}`}
              className="absolute left-0 right-0"
              style={{
                top: `${top}%`,
                height: '1px',
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(168,85,247,0.4) 30%, rgba(6,182,212,0.3) 70%, transparent 100%)',
              }}
            />
          ))}
          {/* Vertical lines */}
          {[25, 50, 75].map((left) => (
            <div
              key={`v-${left}`}
              className="absolute top-0 bottom-0"
              style={{
                left: `${left}%`,
                width: '1px',
                background:
                  'linear-gradient(180deg, transparent 0%, rgba(168,85,247,0.4) 30%, rgba(236,72,153,0.3) 70%, transparent 100%)',
              }}
            />
          ))}
          {/* Diagonal lines */}
          <div
            className="absolute"
            style={{
              top: 0,
              left: 0,
              width: '141%',
              height: '1px',
              background:
                'linear-gradient(90deg, transparent 0%, rgba(168,85,247,0.2) 40%, transparent 100%)',
              transformOrigin: 'top left',
              transform: 'rotate(45deg)',
            }}
          />
          <div
            className="absolute"
            style={{
              bottom: 0,
              right: 0,
              width: '141%',
              height: '1px',
              background:
                'linear-gradient(90deg, transparent 0%, rgba(6,182,212,0.2) 40%, transparent 100%)',
              transformOrigin: 'bottom right',
              transform: 'rotate(45deg)',
            }}
          />
        </div>

        {/* Inner corner accents */}
        <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-neon-purple/30 rounded-tl-lg" />
        <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-neon-cyan/30 rounded-tr-lg" />
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-neon-magenta/30 rounded-bl-lg" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-neon-orange/30 rounded-br-lg" />

        {/* Central glow dot */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-neon-purple/60 blur-sm" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/80" />
      </motion.div>

      {/* Orbiting shapes */}
      {/* Purple circle - top right */}
      <motion.div
        className="absolute w-12 h-12 rounded-full border border-neon-purple/40"
        style={{
          top: '5%',
          right: '10%',
          boxShadow: '0 0 20px rgba(168,85,247,0.2), inset 0 0 20px rgba(168,85,247,0.1)',
        }}
        animate={{
          y: [0, -12, 0],
          x: [0, 8, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Cyan square - bottom left */}
      <motion.div
        className="absolute w-10 h-10 rounded-lg border border-neon-cyan/40"
        style={{
          bottom: '12%',
          left: '5%',
          boxShadow: '0 0 20px rgba(6,182,212,0.2), inset 0 0 20px rgba(6,182,212,0.1)',
        }}
        animate={{
          y: [0, 15, 0],
          x: [0, -10, 0],
          rotate: [0, -90, -180],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      {/* Magenta diamond - top left */}
      <motion.div
        className="absolute w-8 h-8 rounded-sm border border-neon-magenta/40"
        style={{
          top: '15%',
          left: '12%',
          boxShadow: '0 0 15px rgba(236,72,153,0.2), inset 0 0 15px rgba(236,72,153,0.1)',
        }}
        animate={{
          y: [0, -8, 0],
          x: [0, -6, 0],
          rotate: [45, 225, 405],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      {/* Orange circle - bottom right */}
      <motion.div
        className="absolute w-6 h-6 rounded-full border border-neon-orange/50"
        style={{
          bottom: '8%',
          right: '15%',
          boxShadow: '0 0 15px rgba(249,115,22,0.25), inset 0 0 10px rgba(249,115,22,0.1)',
        }}
        animate={{
          y: [0, 10, 0],
          x: [0, 6, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
      />

      {/* Small cyan dot - floating */}
      <motion.div
        className="absolute w-3 h-3 rounded-full bg-neon-cyan/60"
        style={{
          top: '40%',
          right: '2%',
          boxShadow: '0 0 12px rgba(6,182,212,0.4)',
        }}
        animate={{
          y: [0, -18, 0],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3,
        }}
      />

      {/* Small purple dot - floating */}
      <motion.div
        className="absolute w-2.5 h-2.5 rounded-full bg-neon-purple/60"
        style={{
          bottom: '35%',
          left: '8%',
          boxShadow: '0 0 10px rgba(168,85,247,0.4)',
        }}
        animate={{
          y: [0, 14, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5,
        }}
      />
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Grid dot pattern background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Top gradient fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent pointer-events-none z-10" />

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 items-center">
          {/* Left column - Text content (60% = 3/5) */}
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
              {stats.map((_, index) => (
                <div
                  key={`sep-${index}`}
                  className="hidden md:block w-px h-8 bg-zinc-800 last:hidden"
                />
              ))}
            </motion.div>
          </motion.div>

          {/* Right column - Geometric art (40% = 2/5) */}
          <motion.div
            className="lg:col-span-2 hidden md:flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          >
            <GeometricHeroArt />
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none z-10" />
    </section>
  )
}
