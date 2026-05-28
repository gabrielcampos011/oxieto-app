import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Oxieto – Esterilização Industrial com Óxido de Etileno",
  description:
    "Pioneiros no eixo RJ–MG–ES em esterilização industrial exclusiva. Segurança, qualidade e rastreabilidade total garantidas.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${workSans.variable} scroll-smooth`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
