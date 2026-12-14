import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { BrandColor } from "@/data/colegio";

interface PageBannerProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  accentColor?: BrandColor;
}

const ACCENT_BORDER: Record<BrandColor, string> = {
  navy: "bg-navy",
  green: "bg-green",
  orange: "bg-orange",
  blue: "bg-blue",
  magenta: "bg-magenta",
};

const ACCENT_TEXT: Record<BrandColor, string> = {
  navy: "text-navy",
  green: "text-green",
  orange: "text-orange",
  blue: "text-blue",
  magenta: "text-magenta",
};

export function PageBanner({
  kicker,
  title,
  description,
  breadcrumbLabel,
  accentColor = "blue",
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-surface-striped">
      <div
        aria-hidden="true"
        className={`h-1 w-full ${ACCENT_BORDER[accentColor]}`}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <nav
          aria-label="Ruta de navegación"
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500"
        >
          <Link href="/" className="transition-colors hover:text-navy">
            Inicio
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-navy">{breadcrumbLabel}</span>
        </nav>

        <p
          className={`mt-5 font-heading text-xs font-bold uppercase tracking-[0.15em] sm:text-sm ${ACCENT_TEXT[accentColor]}`}
        >
          {kicker}
        </p>

        <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          {description}
        </p>
      </div>
    </section>
  );
}
