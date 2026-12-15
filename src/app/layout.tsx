import type { Metadata, Viewport } from "next";
import { Anybody, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const display = Anybody({
  variable: "--font-anybody",
  subsets: ["latin"],
  axes: ["wdth"],
});

const body = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const title = "Fisioparallevar: vende resultados, no sesiones";
const description =
  "Cursos online de drenaje linfático brasileño, marcaje abdominal colombiano, aparatología y micropuntura para profesionales de la estética. A tu ritmo y con certificado.";

export const metadata: Metadata = {
  metadataBase: new URL("https://fisioparallevar.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Fisioparallevar",
    locale: "es_LA",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#4A1FA0",
};

// Without scripts nothing can follow the scroll, so every section falls back to its resting state.
const NO_SCRIPT_CSS = `
  .track-section, .track-stage { position: static !important; height: auto !important }
  .track, .track-panel { display: block !important; width: auto !important; height: auto !important }
  .track-panel { padding-block: 3rem !important }
  .track-tape { display: none !important }
  .stretch { --wdth: 62 !important }
  [data-scrub] { opacity: 1 !important }
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body>
        <noscript>
          <style>{NO_SCRIPT_CSS}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
