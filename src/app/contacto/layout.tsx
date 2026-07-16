import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contacto — Fale Connosco | UltraPixel.digital',
  description:
    'Entre em contacto com a equipa UltraPixel.digital. Email, morada em Sátão, Viseu, horário de atendimento e formulário de contacto. Respondemos em 24h úteis.',
  keywords: [
    'contacto UltraPixel',
    'suporte cliente',
    'contactar loja online',
    'atendimento ao cliente Portugal',
    'email contacto',
    'Sátão Viseu',
    'formulário contacto',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    url: 'https://ultrapixel.digital/contacto',
    title: 'Contacto — Fale Connosco | UltraPixel.digital',
    description:
      'Contacte a equipa UltraPixel.digital. Email, morada e formulário. Respondemos em 24h úteis.',
    siteName: 'UltraPixel.digital',
    images: [
      {
        url: '/images/hero/hero-bg.png',
        width: 1152,
        height: 864,
        alt: 'Contacto — UltraPixel.digital',
      },
    ],
  },
  alternates: {
    canonical: 'https://ultrapixel.digital/contacto',
  },
}

export default function ContactoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}