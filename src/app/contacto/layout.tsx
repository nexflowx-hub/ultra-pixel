import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contacto — UltraPixel.digital',
  description:
    'Entre em contacto com a equipa UltraPixel.digital. Email, morada, horário de atendimento e formulário de contacto. Respondemos em 24h úteis.',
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