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
  title: "UltraPixel.digital — Loja de Tecnologia & Gaming Premium em Portugal",
  description:
    "UltraPixel.digital: A tua loja online de tecnologia e gaming. Consolas, periféricos, gadgets, notebooks e gift cards. Envio em 24h, garantia de 3 anos. Compra segura em Portugal e Europa.",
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
  ],
  authors: [{ name: "UltraPixel Digital Services, Lda." }],
  creator: "UltraPixel.digital",
  publisher: "UltraPixel Digital Services, Lda.",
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
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://ultrapixel.digital",
    siteName: "UltraPixel.digital",
    title: "UltraPixel.digital — Loja de Tecnologia & Gaming Premium",
    description:
      "Consolas, periféricos, gadgets e mais. Envio 24h em Portugal. Garantia de 3 anos.",
    images: [
      {
        url: "/images/hero/hero-bg.png",
        width: 1152,
        height: 864,
        alt: "UltraPixel.digital — Tecnologia Premium",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UltraPixel.digital",
    description: "Loja de Tecnologia & Gaming Premium em Portugal",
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
  "@type": "OnlineStore",
  name: "UltraPixel.digital",
  url: "https://ultrapixel.digital",
  logo: "https://ultrapixel.digital/logo.svg",
  description: "Loja online de tecnologia e gaming premium em Portugal",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua da Tecnologia, 42",
    addressLocality: "Lisboa",
    postalCode: "1000-001",
    addressCountry: "PT",
  },
  telephone: "+351-XXX-XXX-XXX",
  email: "contato@ultrapixel.digital",
  priceRange: "€€",
  currenciesAccepted: "EUR",
  paymentAccepted: "Credit Card, PayPal, MB Way",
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
        className={`${urbanist.variable} ${jetbrainsMono.variable} font-sans antialiased bg-[#050505] text-white`}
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
