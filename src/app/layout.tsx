import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { Nunito, Outfit } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { COLEGIO } from "@/data/colegio";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${COLEGIO.nombre} | Maternal, Preescolar y Primaria en Villahermosa`,
    template: `%s | ${COLEGIO.nombre}`,
  },
  description: `${COLEGIO.mensajeBienvenida}. Educación integral en Maternal, Preescolar y Primaria en ${COLEGIO.ciudadEstado}.`,
  keywords: [
    "Colegio Alfred Binet",
    "escuela en Villahermosa",
    "maternal Villahermosa",
    "preescolar Villahermosa",
    "primaria Villahermosa",
    "Gaviotas Norte Tabasco",
  ],
};

function checkLogoExists(): boolean {
  const logoRelativePath = COLEGIO.media.logoSrc.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", logoRelativePath);
  return fs.existsSync(fullPath);
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  const hasLogo = checkLogoExists();

  return (
    <html
      lang="es-MX"
      className={`${outfit.variable} ${nunito.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-navy antialiased">
        <Navbar hasLogo={hasLogo} />
        <main className="flex-1">{children}</main>
        <Footer hasLogo={hasLogo} />
        <WhatsAppButton />
      </body>
    </html>
  );
}
