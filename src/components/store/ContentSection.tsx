'use client'

import { motion } from 'framer-motion'
import {
  MessageSquare,
  Newspaper,
  ArrowRight,
  Clock,
  MessageCircle,
  Tag,
  Users,
  TrendingUp,
  Monitor,
  Headphones,
  Laptop,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const forumTopics = [
  {
    id: 1,
    category: 'Gaming',
    categoryColor: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
    title: 'Melhor monitor para PS5?',
    replies: 23,
    timeAgo: 'há 2h',
    icon: Monitor,
  },
  {
    id: 2,
    category: 'Setup',
    categoryColor: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
    title: 'Dúvida: Mesa IKEA para setup dual monitor',
    replies: 15,
    timeAgo: 'há 4h',
    icon: Laptop,
  },
  {
    id: 3,
    category: 'Áudio',
    categoryColor: 'text-pink-400 bg-pink-400/10 border-pink-400/20',
    title: 'Headset wireless vs wired para gaming competitivo',
    replies: 42,
    timeAgo: 'há 6h',
    icon: Headphones,
  },
  {
    id: 4,
    category: 'PC Gaming',
    categoryColor: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
    title: 'Build RTX 5070 — vale a pena esperar?',
    replies: 67,
    timeAgo: 'há 1d',
    icon: TrendingUp,
  },
]

const blogArticles = [
  {
    id: 1,
    category: 'Guia de Compra',
    categoryColor: 'text-purple-400 bg-purple-400/10',
    title: 'Guia de Compra: Consolas 2025',
    excerpt:
      'PS5 Pro, Xbox Series X ou Nintendo Switch 2? Comparamos preços, performance e exclusivos para te ajudar a decidir.',
    date: '15 Jan 2025',
    gradient: 'from-purple-600/30 to-pink-600/30',
  },
  {
    id: 2,
    category: 'Tutorial',
    categoryColor: 'text-cyan-400 bg-cyan-400/10',
    title: 'Como Montar o Setup Gaming Perfeito',
    excerpt:
      'Do monitor ao teclado: dicas essenciais para criar o ambiente gaming dos teus sonhos com orçamento controlado.',
    date: '10 Jan 2025',
    gradient: 'from-cyan-600/30 to-blue-600/30',
  },
  {
    id: 3,
    category: 'Novidades',
    categoryColor: 'text-orange-400 bg-orange-400/10',
    title: 'RTX 5090: Tudo o que Sabemos',
    excerpt:
      'A próxima geração de GPUs NVIDIA promete revolucionar o gaming 4K. Aqui estão os rumores e especificações confirmadas.',
    date: '8 Jan 2025',
    gradient: 'from-orange-600/30 to-red-600/30',
  },
  {
    id: 4,
    category: 'Opinião',
    categoryColor: 'text-green-400 bg-green-400/10',
    title: 'O Futuro do Cloud Gaming em Portugal',
    excerpt:
      'Será que o cloud gaming vai substituir o hardware local? Analisamos as opções disponíveis e a infraestrutura nacional.',
    date: '5 Jan 2025',
    gradient: 'from-green-600/30 to-emerald-600/30',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function ContentSection() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto w-full overflow-hidden">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-zinc-500 font-mono text-sm tracking-widest">
            CONTEÚDO
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            Da Comunidade &{' '}
            <span className="text-gradient-ultra">Ultra Intel</span>
          </h2>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Subsection A — Comunidade (Forum) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">
                Comunidade
              </h3>
              <Badge
                variant="outline"
                className="ml-auto text-xs text-zinc-400 border-white/10"
              >
                <MessageSquare className="w-3 h-3 mr-1" />
                Ao vivo
              </Badge>
            </motion.div>

            {/* Horizontal scrollable forum cards */}
            <div className="flex gap-3 sm:gap-4 overflow-x-auto scrollbar-hide pb-2 -mx-1 px-1">
              {forumTopics.map((topic) => (
                <motion.div
                  key={topic.id}
                  variants={itemVariants}
                  className="glass rounded-2xl p-4 sm:p-5 min-w-[240px] sm:min-w-[280px] max-w-[320px] flex-shrink-0 cursor-pointer group hover:bg-white/[0.06] transition-all duration-300"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Badge
                      variant="outline"
                      className={`text-[11px] font-medium ${topic.categoryColor}`}
                    >
                      <Tag className="w-2.5 h-2.5 mr-1" />
                      {topic.category}
                    </Badge>
                  </div>

                  <h4 className="text-white font-medium text-sm leading-snug mb-4 group-hover:text-purple-300 transition-colors line-clamp-2">
                    {topic.title}
                  </h4>

                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <div className="flex items-center gap-1.5">
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{topic.replies} respostas</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{topic.timeAgo}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants} className="mt-4">
              <button className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors group min-h-[44px]">
                Ver todos os tópicos
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </motion.div>

          {/* Subsection B — Ultra Intel (Blog) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                <Newspaper className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">Ultra Intel</h3>
              <Badge
                variant="outline"
                className="ml-auto text-xs text-zinc-400 border-white/10"
              >
                Novo
              </Badge>
            </motion.div>

            <div className="space-y-4 max-h-[440px] overflow-y-auto scrollbar-thin pr-1">
              {blogArticles.map((article) => (
                <motion.div
                  key={article.id}
                  variants={itemVariants}
                  className="glass rounded-2xl overflow-hidden cursor-pointer group hover:bg-white/[0.06] transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row">
                    {/* Thumbnail placeholder */}
                    <div
                      className={`w-full sm:w-32 h-24 sm:h-auto bg-gradient-to-br ${article.gradient} flex-shrink-0 relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/30" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Newspaper className="w-8 h-8 text-white/20" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-4 sm:p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge
                          variant="secondary"
                          className={`text-[10px] font-medium ${article.categoryColor} border-0`}
                        >
                          {article.category}
                        </Badge>
                        <span className="text-[11px] text-zinc-600 font-mono">
                          {article.date}
                        </span>
                      </div>

                      <h4 className="text-white font-medium text-sm leading-snug mb-1.5 group-hover:text-cyan-300 transition-colors">
                        {article.title}
                      </h4>

                      <p className="text-zinc-500 text-xs leading-relaxed line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants} className="mt-4">
              <button className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors group min-h-[44px]">
                Ver todos os artigos
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
