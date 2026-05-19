import type { Metadata } from "next";
import { Urbanist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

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
  title: "UltraPixel.digital — O Teu Ecossistema Tecnológico Definitivo",
  description:
    "Descobre a loja online de tecnologia e gaming premium. Consolas, periféricos, gadgets e muito mais. Entregas em Portugal e Europa.",
  keywords: [
    "UltraPixel",
    "tecnologia",
    "gaming",
    "consolas",
    "periféricos",
    "gadgets",
    "Portugal",
    "loja online",
  ],
  authors: [{ name: "UltraPixel.digital" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "UltraPixel.digital — Ecossistema Tecnológico",
    description:
      "A loja online de tecnologia e gaming premium. Gaming, Travel Tech, Vibe Tech e muito mais.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className="dark" suppressHydrationWarning>
      <body
        className={`${urbanist.variable} ${jetbrainsMono.variable} font-sans antialiased bg-[#050505] text-white`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
