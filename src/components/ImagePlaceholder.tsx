"use client";

import { useState } from "react";
import Image from "next/image";
import { Camera } from "lucide-react";
import { COLORES_MARCA, type BrandColor } from "@/data/colegio";

export type ImageAspectRatio = "video" | "square" | "portrait" | "wide";

export interface ImagePlaceholderProps {
  /** Ruta de la imagen en /public (ej. "/images/maternal.jpg"). Si está vacía muestra la tarjeta guía. */
  src?: string;
  alt: string;
  aspectRatio: ImageAspectRatio;
  label: string;
  recommendedSize: string;
  /** Acepta un color de marca ("navy" | "green" | "orange" | "blue" | "magenta") o cualquier color hexadecimal. */
  accentColor?: BrandColor | (string & {});
  className?: string;
  /** Permite adaptar el radio de borde en héroes full-bleed o collages (por defecto "rounded-2xl"). */
  roundedClassName?: string;
  priority?: boolean;
}

const ASPECT_RATIO_CLASSES: Record<ImageAspectRatio, string> = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  wide: "aspect-[21/9]",
};

function resolveAccentHex(accentColor?: string): string {
  if (!accentColor) {
    return COLORES_MARCA.blue;
  }

  if (accentColor in COLORES_MARCA) {
    return COLORES_MARCA[accentColor as BrandColor];
  }

  return accentColor;
}

export function ImagePlaceholder({
  src,
  alt,
  aspectRatio,
  label,
  recommendedSize,
  accentColor = "blue",
  className = "",
  roundedClassName = "rounded-2xl",
  priority = false,
}: ImagePlaceholderProps) {
  const [hasError, setHasError] = useState(false);

  const normalizedSrc = src?.trim() ?? "";
  const shouldRenderImage = Boolean(normalizedSrc) && !hasError;
  const aspectClass = ASPECT_RATIO_CLASSES[aspectRatio];
  const accentHex = resolveAccentHex(accentColor);

  if (shouldRenderImage) {
    return (
      <div
        className={`group relative w-full overflow-hidden bg-surface shadow-sm ring-1 ring-slate-200/80 ${roundedClassName} ${aspectClass} ${className}`}
      >
        <Image
          src={normalizedSrc}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          onError={() => setHasError(true)}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} — espacio reservado para fotografía (${recommendedSize})`}
      style={{
        borderColor: `${accentHex}55`,
        backgroundColor: `${accentHex}0A`,
      }}
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden border-2 border-dashed p-6 text-center transition-colors ${roundedClassName} ${aspectClass} ${className}`}
    >
      <div
        style={{
          backgroundColor: `${accentHex}1A`,
          color: accentHex,
        }}
        className="flex h-12 w-12 items-center justify-center rounded-2xl shadow-xs"
      >
        <Camera className="h-6 w-6" aria-hidden="true" />
      </div>

      <p className="mt-3.5 font-heading text-sm font-bold text-navy sm:text-base">
        {label}
      </p>

      <span
        style={{
          color: accentHex,
          borderColor: `${accentHex}33`,
        }}
        className="mt-2 inline-flex items-center rounded-full border bg-white/90 px-3 py-1 text-xs font-semibold shadow-2xs"
      >
        Medida sugerida: {recommendedSize}
      </span>

      <p className="mt-2 text-[11px] font-medium text-slate-500">
        Espacio listo para fotografía · /public/images/
      </p>
    </div>
  );
}
