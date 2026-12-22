import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/layout/BottomNav";
import GoogleProvider from "@/components/providers/GoogleProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Feriant | Comprá y vendé moda", template: "%s | Feriant" },
  description: "Comprá y vendé ropa, calzado y accesorios en Feriant. Encontrá prendas únicas o publicá gratis en el marketplace de moda argentino.",
  keywords: ["Feriant", "comprar ropa online", "vender ropa", "marketplace de moda", "ropa usada", "moda argentina", "calzado", "accesorios"],
  authors: [{ name: "Feriant" }],
  creator: "Feriant",
  metadataBase: new URL("https://frontend-amber-ten-79.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://frontend-amber-ten-79.vercel.app",
    siteName: "Feriant",
    title: "Feriant | Comprá y vendé moda",
    description: "Encontrá prendas únicas o publicá gratis en el marketplace de moda argentino.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Feriant — Comprá y vendé moda" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Feriant | Comprá y vendé moda",
    description: "Encontrá prendas únicas o publicá gratis en el marketplace de moda argentino.",
    images: ["/opengraph-image"],
  },
  manifest: "/manifest.json",
  icons: { icon: "/icon.svg", apple: "/icon-192.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <GoogleProvider>
          <main className="min-h-screen">{children}</main>
          <BottomNav />
        </GoogleProvider>
      </body>
    </html>
  );
}
