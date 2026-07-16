import type { Metadata } from "next";
import { Urbanist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import SplashWrapper from "@/components/store/SplashWrapper";
import ChatWidget from "@/components/store/ChatWidget";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ultrapixel.digital"),
  title: "UltraPixel.digital — Tecnologia, Gaming & N8N em Portugal",
  description:
    "Tecnologia, gaming e workflows N8N prontos a usar. Envio 24h, garantia 3 anos, devolução 14 dias. Compra segura em Portugal.",
  keywords: [
    "UltraPixel",
    "tecnologia Portugal",
    "gaming",
    "loja online",
    "consolas",
    "PS5",
    "Xbox",
    "Nintendo Switch",
    "periféricos gaming",
    "headset gaming",
    "notebook",
    "gadgets",
    "gift cards Steam",
    "teclado mecânico",
    "monitor gaming",
    "comprar tecnologia online",
    "entrega rápida Portugal",
    "N8N",
    "automação",
    "workflows digitais",
    "workflows N8N prontos",
    "automação empresarial",
    "soluções digitais",
    "automação para clínicas",
    "automação e-commerce",
    "garantia 3 anos",
    "envio 24h",
    "devolução 14 dias",
    "compra segura",
    "loja tecnologia Portugal",
    "comprar online Portugal",
  ],
  authors: [{ name: "Greenpocket, Unipessoal Lda." }],
  creator: "UltraPixel.digital",
  publisher: "Greenpocket, Unipessoal Lda.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "YOUR_GOOGLE_SITE_VERIFICATION_CODE",
  },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://ultrapixel.digital",
    siteName: "UltraPixel.digital",
    title: "UltraPixel.digital — Tecnologia, Gaming & N8N em Portugal",
    description:
      "Loja de tecnologia, gaming e workflows N8N prontos. Envio 24h, garantia 3 anos. Compra segura em Portugal.",
    category: "E-commerce",
    images: [
      {
        url: "/images/hero/hero-bg.png",
        width: 1152,
        height: 864,
        alt: "UltraPixel.digital — Tecnologia, Gaming & N8N",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UltraPixel.digital — Tecnologia, Gaming & N8N",
    description:
      "Loja de tecnologia, gaming e workflows N8N prontos em Portugal. Envio 24h, garantia 3 anos.",
    images: ["/images/hero/hero-bg.png"],
  },
  alternates: {
    canonical: "https://ultrapixel.digital",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "OnlineStore",
      name: "UltraPixel.digital",
      url: "https://ultrapixel.digital",
      logo: "https://ultrapixel.digital/logo.svg",
      description:
        "Loja online de tecnologia, gaming e automação N8N em Portugal. Greenpocket, Unipessoal Lda - NIPC PT516259342.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Estrada do Cardal, Nº 21, Rdc",
        addressLocality: "Sátão",
        postalCode: "3560-133",
        addressRegion: "Viseu",
        addressCountry: "PT",
      },
      telephone: "+351-XXX-XXX-XXX",
      email: "contato@ultrapixel.digital",
      priceRange: "€€",
      currenciesAccepted: "EUR",
      paymentAccepted:
        "Visa, Mastercard, MB Way, Apple Pay, Bizum, PIX",
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "PT",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 1,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 2,
            unitCode: "DAY",
          },
        },
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Produtos UltraPixel.digital",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Hardware de Gaming e Tecnologia",
              description:
                "Consolas, periféricos, monitores, notebooks e gadgets de tecnologia premium.",
              category: "Hardware de Tecnologia e Gaming",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "DigitalProduct",
              name: "Workflows N8N Prontos",
              description:
                "Workflows de automação N8N prontos a usar para e-commerce, clínicas e empresas.",
              category: "Automação Digital e Workflows",
            },
          },
        ],
      },
    },
    {
      "@type": "SoftwareApplication",
      name: "Workflows N8N — UltraPixel.digital",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Coleção de workflows N8N prontos para automação empresarial, e-commerce e gestão de clínicas. Soluções digitais profissionais.",
      url: "https://ultrapixel.digital",
      offers: {
        "@type": "Offer",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
      },
      publisher: {
        "@type": "Organization",
        name: "Greenpocket, Unipessoal Lda.",
        identifier: "PT516259342",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${urbanist.variable} ${jetbrainsMono.variable} font-sans antialiased bg-[#050505] text-white overflow-x-hidden`}
      >
        <SplashWrapper>
          {children}
        </SplashWrapper>
        <ChatWidget />
        <Toaster />
      </body>
    </html>
  );
}
