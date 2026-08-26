import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tiago de Morais Rocha | Sistemas Web e Automações",
  description:
    "Tiago de Morais Rocha desenvolve sistemas web, automações e integrações sob medida para comércios e negócios.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
