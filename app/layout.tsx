import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "../styles/globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Estética Premium Auto Care | O brilho que seu carro merece",
  description: "Especialistas em Vitrificação, Polimento e Higienização Detalhada para carros de luxo e entusiastas automotivos.",
  keywords: "estética automotiva, vitrificação, polimento, higienização, auto care premium",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="antialiased bg-brand-black text-white">
        {children}
      </body>
    </html>
  );
}
