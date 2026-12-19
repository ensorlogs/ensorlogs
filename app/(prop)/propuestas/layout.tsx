import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "../../globals.css";
import "./propuesta.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-eis",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-eis-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Propuesta", template: "%s" },
  robots: { index: false, follow: false },
};

export default function PropuestasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
