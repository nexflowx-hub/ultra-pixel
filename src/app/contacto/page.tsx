'use client'

import { useState, FormEvent } from 'react'
import Link from 'next/link'
import { toast } from 'sonner'
import {
  ArrowLeft,
  Mail,
  MapPin,
  FileText,
  Clock,
  Send,
  Instagram,
  Twitter,
  Youtube,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'contato@ultrapixel.digital',
    href: 'mailto:contato@ultrapixel.digital',
  },
  {
    icon: MapPin,
    label: 'Morada',
    value: 'Estrada do Cardal, Nº 21, Rcd Sátão, 3560-133 Sátão, Viseu',
    href: null,
  },
  {
    icon: FileText,
    label: 'NIPC',
    value: 'PT516259342',
    href: null,
  },
  {
    icon: Clock,
    label: 'Horário de Atendimento',
    value: 'Segunda a Sexta: 9h00 – 18h00',
    href: null,
  },
]

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Twitter, label: 'Twitter / X', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
  { icon: MessageCircle, label: 'Discord', href: '#' },
]

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Por favor, preencha todos os campos obrigatórios.')
      return
    }
    setIsSubmitting(true)
    // Simulate sending
    setTimeout(() => {
      setIsSubmitting(false)
      toast.success('Mensagem enviada com sucesso!', {
        description: 'Responderemos no mais curto prazo.',
      })
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 1200)
  }

  return (
    <main className="bg-[#050505] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-16 md:py-24">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar à página inicial
        </Link>

        {/* Page Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Mail className="w-6 h-6 text-purple-500" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              Suporte
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gradient-ultra mb-4">
            Contacto
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
            Tem alguma questão ou precisa de ajuda? Estamos aqui para si.
            Envie-nos uma mensagem ou utilize as informações de contacto abaixo.
          </p>
        </header>

        <div className="space-y-8">
          {/* Contact Info Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="glass rounded-2xl p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-1">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-sm text-white hover:text-purple-400 transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm text-white">{info.value}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Contact Form */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-6">
              Envie-nos uma Mensagem
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-zinc-400">
                    Nome <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="O seu nome"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-zinc-600 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-zinc-400">
                    Email <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="o.seu@email.com"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-zinc-600 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-zinc-400">
                  Assunto
                </Label>
                <Input
                  id="subject"
                  type="text"
                  placeholder="Assunto da mensagem (opcional)"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-zinc-600 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-zinc-400">
                  Mensagem <span className="text-red-400">*</span>
                </Label>
                <Textarea
                  id="message"
                  placeholder="Escreva a sua mensagem aqui..."
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-zinc-600 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 min-h-[140px]"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-xl h-11 px-8"
              >
                {isSubmitting ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    A enviar...
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Enviar Mensagem
                  </span>
                )}
              </Button>
            </form>
          </section>

          {/* Social Links */}
          <section className="glass rounded-2xl p-6 md:p-8 text-center">
            <h2 className="text-lg font-semibold text-white mb-2">
              Siga-nos nas Redes Sociais
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed mb-6">
              Mantenha-se atualizado com novidades, promoções exclusivas e
              conteúdo técnico.
            </p>
            <div className="flex items-center justify-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-12 h-12 rounded-xl glass flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </section>

          {/* Response Time Info */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-1.5">
                  Tempo de Resposta
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Procuramos responder a todas as mensagens no prazo máximo de{' '}
                  <strong className="text-white">24 horas úteis</strong>. Em
                  períodos de alta procura (campanhas promocionais, lançamentos),
                  o tempo de resposta pode ser ligeiramente superior.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}