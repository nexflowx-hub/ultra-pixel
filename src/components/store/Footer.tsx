import Image from 'next/image'
import Link from 'next/link'
import {
  Instagram,
  Twitter,
  Youtube,
  MessageCircle,
  Mail,
  MapPin,
  Shield,
  FileText,
  ExternalLink,
} from 'lucide-react'

const storeLinks = [
  { label: 'Gaming', href: '#' },
  { label: 'Travel Tech', href: '#' },
  { label: 'Vibe Tech', href: '#' },
  { label: 'PC Store', href: '#' },
  { label: 'Office', href: '#' },
  { label: 'Gift Cards (em breve)', href: '#', disabled: true },
]

const supportLinks = [
  { label: 'FAQ', href: '/faq' },
  { label: 'Política de Envio e Logística', href: '/envios' },
  { label: 'Política de Devoluções e Reembolsos', href: '/devolucoes' },
  { label: 'Garantia de 3 Anos', href: '/garantia' },
  { label: 'Livre Resolução (14 dias)', href: '/resolucao' },
  { label: 'Contacto', href: '/contacto' },
]

const legalLinks = [
  {
    label: 'Política de Privacidade (RGPD)',
    href: '/privacidade',
    external: false,
  },
  { label: 'Termos e Condições', href: '/termos', external: false },
  { label: 'Política de Cookies', href: '/cookies', external: false },
  {
    label: 'Livro de Reclamações Digital',
    href: 'https://www.livroreclamacoes.pt/Inicio',
    external: true,
  },
]

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter / X' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: MessageCircle, href: '#', label: 'Discord' },
]

const paymentLogos = [
  { src: '/images/payments/visa.svg', alt: 'Visa' },
  { src: '/images/payments/mastercard.svg', alt: 'Mastercard' },
  { src: '/images/payments/mbway.svg', alt: 'MB WAY' },
  { src: '/images/payments/apple-pay.svg', alt: 'Apple Pay' },
  { src: '/images/payments/bizum.svg', alt: 'Bizum' },
  { src: '/images/payments/pix.svg', alt: 'PIX' },
]

function LivroReclamacoesBadge() {
  return (
    <a
      href="https://www.livroreclamacoes.pt/Inicio"
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 bg-white/[0.04] border border-white/[0.08] hover:border-purple-500/30 transition-all duration-300 hover:bg-white/[0.06]"
      aria-label="Livro de Reclamações Digital"
    >
      {/* Book icon with gradient */}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <defs>
          <linearGradient id="bookGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#c084fc" />
            <stop offset="0.5" stopColor="#ec4899" />
            <stop offset="1" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        {/* Book cover */}
        <path
          d="M4 4.5C4 3.672 4.672 3 5.5 3H12V19H5.5C4.672 19 4 18.328 4 17.5V4.5Z"
          stroke="url(#bookGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Book pages */}
        <path
          d="M12 3C12 3 12.5 3.67 12.5 4.5V19C12.5 19 12 18.33 12 17.5V3Z"
          fill="url(#bookGrad)"
          opacity="0.3"
        />
        <path
          d="M12 3L20 5V19L12 17V3Z"
          stroke="url(#bookGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Lines on pages */}
        <line x1="14.5" y1="8" x2="18" y2="8.75" stroke="url(#bookGrad)" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <line x1="14.5" y1="11" x2="18" y2="11.75" stroke="url(#bookGrad)" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <line x1="14.5" y1="14" x2="17" y2="14.5" stroke="url(#bookGrad)" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        {/* Pencil/marking symbol */}
        <path
          d="M6 15L7.5 12L9 15L7.5 16.5L6 15Z"
          fill="url(#bookGrad)"
          opacity="0.6"
        />
      </svg>
      {/* Text */}
      <div className="flex flex-col">
        <span
          className="text-[11px] font-semibold leading-tight bg-clip-text text-transparent"
          style={{
            backgroundImage: 'linear-gradient(135deg, #c084fc, #ec4899, #06b6d4)',
          }}
        >
          Livro de Reclamações
        </span>
        <span className="text-[9px] text-zinc-600 leading-tight mt-0.5">
          livroreclamacoes.pt
        </span>
      </div>
      <ExternalLink className="w-3 h-3 text-zinc-600 group-hover:text-purple-400 transition-colors flex-shrink-0" />
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#030303] border-t border-white/[0.06]">
      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-12 sm:pt-16 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-5">
              <span className="text-xl font-bold text-white">UltraPixel</span>
              <span className="text-xl font-bold text-gradient-ultra">
                .digital
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6 max-w-xs">
              O teu ecossistema tecnológico definitivo. Tecnologia premium com
              entrega rápida em Portugal e Europa.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-11 h-11 rounded-xl glass flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <social.icon className="w-[18px] h-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Loja */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Loja
            </h4>
            <ul className="space-y-1">
              {storeLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`text-sm transition-colors py-2 block ${
                      link.disabled
                        ? 'text-zinc-700 cursor-not-allowed'
                        : 'text-zinc-500 hover:text-white'
                    }`}
                    {...(link.disabled
                      ? { tabIndex: -1, 'aria-disabled': true }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Suporte */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Suporte
            </h4>
            <ul className="space-y-1">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-zinc-500 hover:text-white transition-colors text-sm py-2 block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Legal */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Legal
            </h4>
            <ul className="space-y-1">
              {legalLinks.map((link) =>
                link.external ? (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-500 hover:text-white transition-colors text-sm inline-flex items-center gap-1.5 py-2"
                    >
                      {link.label}
                      <ExternalLink className="w-3 h-3 opacity-50" />
                    </a>
                  </li>
                ) : (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-zinc-500 hover:text-white transition-colors text-sm py-2 block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>

            {/* Livro de Reclamações Badge */}
            <div className="mt-6">
              <LivroReclamacoesBadge />
            </div>

            {/* RAL Info */}
            <div className="mt-5 pt-5 border-t border-white/[0.06]">
              <div className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-zinc-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[11px] text-zinc-600 leading-relaxed">
                    Entidade de Resolução Alternativa de Litígios:
                  </p>
                  <p className="text-xs text-zinc-600 leading-relaxed mt-1">
                    Centro de Arbitragem de Conflitos de Consumo de Lisboa
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6">
            {/* Company Info */}
            <div className="space-y-1.5">
              <p className="text-zinc-600 text-xs font-medium">
                Greenpocket, Unipessoal Lda
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-zinc-700 text-[11px]">
                <span className="inline-flex items-center gap-1">
                  <FileText className="w-3 h-3" />
                  NIPC: PT516259342
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  Estrada do Cardal, Nº 21, Rdc, 3560-133 Sátão, Viseu
                </span>
                <a
                  href="mailto:contato@ultrapixel.digital"
                  className="inline-flex items-center gap-1 text-zinc-700 hover:text-zinc-400 transition-colors"
                >
                  <Mail className="w-3 h-3" />
                  contato@ultrapixel.digital
                </a>
              </div>
            </div>

            {/* Payment Method Logos */}
            <div className="flex items-center gap-2 flex-wrap">
              {paymentLogos.map((payment) => (
                <div
                  key={payment.alt}
                  className="rounded-lg bg-white/[0.06] p-2 flex items-center justify-center w-12 h-8 opacity-70 hover:opacity-100 transition-opacity duration-200"
                >
                  <Image
                    src={payment.src}
                    alt={payment.alt}
                    width={36}
                    height={24}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-4 sm:mt-6 pt-4 border-t border-white/[0.04]">
            <p className="text-zinc-700 text-[11px] text-left">
              © 2025 UltraPixel.digital — Todos os direitos reservados.
            </p>
            <p className="text-zinc-700 text-[10px] text-left mt-0.5">
              Greenpocket, Unipessoal Lda | NIPC: PT516259342
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}