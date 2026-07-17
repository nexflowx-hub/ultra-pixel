import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout — UltraPixel.digital",
  description:
    "Finalize a sua compra na UltraPixel.digital. Pagamento seguro com MB WAY, Multibanco, Cartão de Crédito e PIX.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "https://ultrapixel.digital/checkout",
  },
};

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}