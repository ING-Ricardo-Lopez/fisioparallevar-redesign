import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fisioparallevar — Academia de Estética Reductiva",
  description:
    "Certifícate con Fisioparallevar. Capacitaciones en drenaje linfático brasileño, marcaje abdominal colombiano, micropuntura y más. +15.000 alumnas en 23 países.",
  openGraph: {
    title: "Fisioparallevar — Transforma tu carrera en estética reductiva",
    description:
      "Conviértete en experta en técnicas brasileñas y colombianas en menos de 10 días.",
    url: "https://fisioparallevar.com",
    siteName: "Fisioparallevar",
    locale: "es_LA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
