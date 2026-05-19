'use client'

import { motion } from 'framer-motion'
import {
  Gamepad2,
  Monitor,
  Plane,
  Sparkles,
  Briefcase,
  Gift,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface CategoryCard {
  icon: LucideIcon
  title: string
  description: string
  badge?: string
  badgeAccent?: 'default' | 'coming-soon'
  glowClass: string
  accentGradient: string
  iconBg: string
  iconColor: string
  orbColor: string
  orbHoverColor: string
  borderHoverColor: string
  spanLarge?: boolean
  dimmed?: boolean
}

const categories: CategoryCard[] = [
  {
    icon: Gamepad2,
    title: 'Gaming',
    description: 'Consolas, Acessórios, Jogos',
    badge: '+450 produtos',
    glowClass: 'glow-purple',
    accentGradient: 'from-purple-500 to-pink-500',
    iconBg: 'bg-purple-500/10',
    iconColor: 'text-purple-400',
    orbColor: 'bg-purple-500/20',
    orbHoverColor: 'group-hover:bg-purple-500/30',
    borderHoverColor: 'group-hover:border-purple-500/30',
    spanLarge: true,
  },
  {
    icon: Monitor,
    title: 'PC Store',
    description: 'Notebooks, Computadores e Periféricos de Elite',
    badge: '+320 produtos',
    glowClass: 'glow-cyan',
    accentGradient: 'from-cyan-500 to-blue-500',
    iconBg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-400',
    orbColor: 'bg-cyan-500/20',
    orbHoverColor: 'group-hover:bg-cyan-500/30',
    borderHoverColor: 'group-hover:border-cyan-500/30',
    spanLarge: true,
  },
  {
    icon: Plane,
    title: 'Travel Tech',
    description: 'Acessórios para Nómadas Digitais',
    glowClass: 'glow-cyan',
    accentGradient: 'from-slate-400 to-cyan-500',
    iconBg: 'bg-slate-500/10',
    iconColor: 'text-slate-400',
    orbColor: 'bg-slate-500/15',
    orbHoverColor: 'group-hover:bg-cyan-500/25',
    borderHoverColor: 'group-hover:border-cyan-500/25',
  },
  {
    icon: Sparkles,
    title: 'Vibe Tech',
    description: 'Gadgets Digitais Disruptivos',
    glowClass: 'glow-magenta',
    accentGradient: 'from-magenta-500 to-pink-500',
    iconBg: 'bg-pink-500/10',
    iconColor: 'text-pink-400',
    orbColor: 'bg-pink-500/15',
    orbHoverColor: 'group-hover:bg-pink-500/30',
    borderHoverColor: 'group-hover:border-pink-500/30',
  },
  {
    icon: Briefcase,
    title: 'Office',
    description: 'Papelaria Premium e Organização',
    glowClass: 'glow-green',
    accentGradient: 'from-green-500 to-emerald-500',
    iconBg: 'bg-green-500/10',
    iconColor: 'text-green-400',
    orbColor: 'bg-green-500/15',
    orbHoverColor: 'group-hover:bg-green-500/30',
    borderHoverColor: 'group-hover:border-green-500/30',
  },
  {
    icon: Gift,
    title: 'Gift Cards',
    description: 'Steam, PSN, Xbox e mais',
    badgeAccent: 'coming-soon',
    glowClass: 'glow-orange',
    accentGradient: 'from-orange-500 to-amber-500',
    iconBg: 'bg-orange-500/10',
    iconColor: 'text-orange-400',
    orbColor: 'bg-orange-500/15',
    orbHoverColor: 'group-hover:bg-orange-500/30',
    borderHoverColor: 'group-hover:border-orange-500/30',
    dimmed: true,
  },
]

function CategoryCardItem({ card }: { card: CategoryCard }) {
  const IconComponent = card.icon

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`glass rounded-3xl p-6 md:p-8 group cursor-pointer relative overflow-hidden
        border border-white/[0.06]
        ${card.borderHoverColor}
        transition-colors duration-300
        ${card.spanLarge ? 'lg:col-span-2' : ''}
        ${card.dimmed ? 'opacity-75' : ''}`}
    >
      {/* Background gradient orb */}
      <div
        className={`absolute top-0 right-0 w-32 h-32 ${card.orbColor} rounded-full blur-3xl ${card.orbHoverColor} transition-colors duration-300`}
      />

      {/* Gradient accent line at top */}
      <div
        className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r ${card.accentGradient} opacity-20 group-hover:opacity-50 transition-opacity duration-300`}
      />

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <motion.div
            whileHover={{ rotate: -8, scale: 1.1 }}
            transition={{ duration: 0.3 }}
            className={`w-12 h-12 rounded-2xl ${card.iconBg} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}
          >
            <IconComponent className={`w-6 h-6 ${card.iconColor}`} />
          </motion.div>

          {card.badgeAccent === 'coming-soon' ? (
            <motion.span
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center rounded-full px-3 py-1 text-xs font-mono font-semibold tracking-wider text-white bg-gradient-to-r from-orange-500 to-amber-500"
            >
              EM BREVE
            </motion.span>
          ) : card.badge ? (
            <Badge
              variant="secondary"
              className="font-mono text-xs bg-white/[0.06] text-zinc-400 border border-white/[0.08]"
            >
              {card.badge}
            </Badge>
          ) : null}
        </div>

        <h3 className="text-xl font-semibold text-white mb-1 group-hover:text-white transition-colors duration-300">
          {card.title}
        </h3>
        <p className="text-zinc-400 text-sm leading-relaxed">{card.description}</p>

        {/* Hover arrow */}
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          whileHover={{ opacity: 1, x: 0 }}
          className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-[-8px] transition-all duration-300"
        >
          <ArrowRight className={`w-5 h-5 ${card.iconColor} opacity-60`} />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function BentoGrid() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-6 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-10 md:mb-14">
        <span className="block text-zinc-500 font-mono text-sm tracking-widest mb-3">
          CATEGORIAS
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Explora o Nosso Universo
        </h2>
        {/* Gradient line separator */}
        <div className="h-px w-24 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 opacity-60" />
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {categories.map((card) => (
          <CategoryCardItem key={card.title} card={card} />
        ))}
      </div>
    </section>
  )
}
