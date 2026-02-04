// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DankaStur | Produk Digital Berkualitas untuk Gamers & Developer",
  description:
    "Beli script, bot, dan produk digital premium dengan harga terjangkau. Pengiriman instan, support aktif, dan garansi no scam!",
  keywords:
    "produk digital, script discord, bot discord, jasa developer, beli script murah",
  openGraph: {
    title: "DankaStur | Produk Digital Berkualitas untuk Gamers & Developer",
    description:
      "Beli script, bot, dan produk digital premium dengan harga terjangkau. Pengiriman instan, support aktif, dan garansi no scam!",
    url: "https://dankastur.web.id",
    siteName: "DankaStur",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
