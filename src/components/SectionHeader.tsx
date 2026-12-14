import type { BrandColor } from "@/data/colegio";

interface SectionHeaderProps {
  /** Antetítulo breve en mayúsculas (kicker editorial estilo arji.edu.mx). */
  kicker: string;
  title: string;
  headingId?: string;
  description?: string;
  accentColor?: BrandColor;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

const KICKER_COLORS: Record<BrandColor, string> = {
  navy: "text-navy",
  green: "text-green",
  orange: "text-orange",
  blue: "text-blue",
  magenta: "text-magenta",
};

const KICKER_COLORS_DARK: Record<BrandColor, string> = {
  navy: "text-slate-300",
  green: "text-green-soft",
  orange: "text-orange",
  blue: "text-blue-soft",
  magenta: "text-magenta-soft",
};

export function SectionHeader({
  kicker,
  title,
  headingId,
  description,
  accentColor = "blue",
  align = "left",
  tone = "light",
  className = "",
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={`${isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <p
        className={`font-heading text-xs font-bold uppercase tracking-[0.15em] sm:text-sm ${
          isDark ? KICKER_COLORS_DARK[accentColor] : KICKER_COLORS[accentColor]
        }`}
      >
        {kicker}
      </p>

      <h2
        id={headingId}
        className={`mt-2.5 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
