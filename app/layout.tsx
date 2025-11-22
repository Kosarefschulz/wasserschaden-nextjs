import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Wasserschaden Kalkulator PRO | Next.js 16",
  description: "Professioneller Kalkulator für Wasserschaden-Sanierung mit Rückbau, Wiederaufbau, Werkzeug und Angebot-Erstellung",
  keywords: ["Wasserschaden", "Kalkulator", "Sanierung", "Rückbau", "Wiederaufbau", "Bau"],
  authors: [{ name: "Sergej Schulz" }],
  openGraph: {
    title: "Wasserschaden Kalkulator PRO",
    description: "Professioneller Kalkulator für Wasserschaden-Sanierung",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
