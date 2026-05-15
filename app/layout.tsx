import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "../styles/globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Estética Premium Auto Care | O brilho que seu carro merece",
  description:
    "Especialistas em Vitrificação, Polimento Técnico e Higienização Detalhada. Cuidamos do seu carro com produtos certificados e mão de obra de elite.",
  keywords:
    "estética automotiva, vitrificação de pintura, polimento, higienização, auto care premium",
  openGraph: {
    title: "Estética Premium Auto Care",
    description: "O brilho que seu carro merece.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
