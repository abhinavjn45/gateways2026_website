import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import { CONFIG } from "@/lib/config";
import "./globals.css";

/**
 * Both faces are self-hosted at BUILD time by next/font — no runtime request to
 * Google's CDN and no render-blocking external stylesheet, which is the main
 * thing this version gains over the static one. They are exposed as CSS
 * variables and consumed by `--serif` / `--mono` in `globals.css`.
 *
 * Neither is a variable font, so both need their weights declared up front.
 * Instrument Serif ships one weight and is used at 400 throughout; the italic
 * is a genuinely separate file and is loaded because the teaser leans on it.
 */
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-serif",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-plex-mono",
});

const FAVICON =
  CONFIG.logos.favicon;

const TITLE = `${CONFIG.eventName}`;
const DESCRIPTION = `${CONFIG.eventName} begins ${CONFIG.dateLabel}. The theme reveal is coming.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  icons: {
    icon: FAVICON,
  },
  openGraph: {
    title: TITLE,
    description: "8 October 2026. Something is opening.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050711",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
