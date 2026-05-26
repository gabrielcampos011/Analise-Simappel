import type { Metadata } from "next";
import { Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Análise de Desempenho — Simappel | Go&Grow",
  description:
    "Relatório de análise de desempenho e experiência do site simappel.com, elaborado por Go&Grow.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${sora.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#06060a] text-[#f0f0f4]">
        {children}
      </body>
    </html>
  );
}
