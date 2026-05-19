import {
  Instagram,
  Twitter,
  Youtube,
  MessageCircle,
  Mail,
  MapPin,
  Shield,
  FileText,
  CreditCard,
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
  { label: 'FAQ', href: '#' },
  { label: 'Política de Envio e Logística', href: '#' },
  { label: 'Política de Devoluções e Reembolsos', href: '#' },
  { label: 'Garantia de 3 Anos', href: '#' },
  { label: 'Livre Resolução (14 dias)', href: '#' },
  { label: 'Contacto', href: '#' },
]

const legalLinks = [
  {
    label: 'Política de Privacidade (RGPD)',
    href: '#',
    external: false,
  },
  { label: 'Termos e Condições', href: '#', external: false },
  { label: 'Política de Cookies', href: '#', external: false },
  {
    label: 'Livro de Reclamações Digital',
    href: 'https://www.livroreclamacoes.pt/',
    external: true,
  },
  { label: 'Entidades RAL', href: '#ral', external: false },
]

const socialLinks = [
  {
    icon: Instagram,
    href: '#',
    label: 'Instagram',
  },
  {
    icon: Twitter,
    href: '#',
    label: 'Twitter / X',
  },
  {
    icon: Youtube,
    href: '#',
    label: 'YouTube',
  },
  {
    icon: MessageCircle,
    href: '#',
    label: 'Discord',
  },
]

const paymentMethods = ['Visa', 'Mastercard', 'MB Way', 'PayPal']

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#030303] border-t border-white/[0.06]">
      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-10">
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
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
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
            <ul className="space-y-3">
              {storeLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`text-sm transition-colors ${
                      link.disabled
                        ? 'text-zinc-700 cursor-not-allowed'
                        : 'text-zinc-500 hover:text-white'
                    }`}
                    {...(link.disabled ? { tabIndex: -1, 'aria-disabled': true } : {})}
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
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-zinc-500 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Legal */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Legal
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external
                      ? {
                          target: '_blank',
                          rel: 'noopener noreferrer',
                        }
                      : {})}
                    className="text-zinc-500 hover:text-white transition-colors text-sm inline-flex items-center gap-1.5"
                  >
                    {link.label}
                    {link.external && (
                      <ExternalLink className="w-3 h-3 opacity-50" />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* RAL Info */}
            <div id="ral" className="mt-5 pt-5 border-t border-white/[0.06]">
              <div className="flex items-start gap-2 mb-2">
                <Shield className="w-4 h-4 text-zinc-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[11px] text-zinc-600 leading-relaxed">
                    Entidade de Resolução Alternativa de Litígios:
                  </p>
                  <p className="text-[11px] text-zinc-600 leading-relaxed mt-1">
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
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6">
            {/* Company Info */}
            <div className="space-y-1.5">
              <p className="text-zinc-600 text-xs font-medium">
                UltraPixel Digital Services, Lda.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-zinc-700 text-[11px]">
                <span className="inline-flex items-center gap-1">
                  <FileText className="w-3 h-3" />
                  NIF: 516 123 456
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  Rua da Tecnologia, 42, 1000-001 Lisboa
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

            {/* Payment Methods */}
            <div className="flex items-center gap-2 flex-wrap">
              <CreditCard className="w-4 h-4 text-zinc-600 mr-1" />
              {paymentMethods.map((method) => (
                <span
                  key={method}
                  className="rounded-md px-2.5 py-1 bg-white/[0.06] text-zinc-400 text-xs font-mono"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-4 sm:mt-6 pt-4 border-t border-white/[0.04]">
            <p className="text-zinc-700 text-[11px] text-left">
              © 2025 UltraPixel.digital — Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
