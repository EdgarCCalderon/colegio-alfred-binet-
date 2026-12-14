"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Camera } from "lucide-react";
import {
  COLEGIO,
  COLORES_MARCA,
  HERO_SLIDES,
  PILARES_HERO,
  buildWhatsAppUrl,
  type BrandColor,
} from "@/data/colegio";
import { WhatsAppIcon } from "./SocialIcons";

const PILLAR_BG: Record<BrandColor, string> = {
  navy: "bg-navy",
  green: "bg-green",
  orange: "bg-orange",
  blue: "bg-blue",
  magenta: "bg-magenta",
};

const SLIDE_INTERVAL_MS = 5000;

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  const whatsappUrl = buildWhatsAppUrl(COLEGIO.whatsapp.mensajePredeterminado);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches || HERO_SLIDES.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];
  const currentHasPhoto =
    Boolean(currentSlide.src.trim()) && !failedSlides[currentSlide.id];

  return (
    <div className="relative bg-white">
      {/* Contenedor Hero full-bleed con carrusel de fotos de fondo y contenido estático al frente */}
      <section
        aria-roledescription="carousel"
        aria-label="Presentación principal de Colegio Alfred Binet"
        className="relative min-h-[540px] w-full overflow-hidden bg-navy sm:min-h-[600px] lg:min-h-[650px]"
      >
        {/* Capa 1: Diapositivas de fondo con transición suave */}
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const hasValidSrc =
            Boolean(slide.src.trim()) && !failedSlides[slide.id];
          const accentHex = COLORES_MARCA[slide.accentColor];

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              {hasValidSrc ? (
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className={`object-cover object-center transition-transform duration-[6000ms] ease-out ${
                    isActive ? "scale-105" : "scale-100"
                  }`}
                  onError={() =>
                    setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                  }
                />
              ) : (
                /* Fondo elegante de marcador mientras se cargan las fotos reales */
                <div
                  className="h-full w-full"
                  style={{
                    background: `radial-gradient(circle at 78% 36%, ${accentHex}42 0%, rgba(21,36,65,0.92) 52%, #0e192e 100%)`,
                  }}
                >
                  <div
                    className="h-full w-full opacity-20"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}

        {/* Velo oscuro degradado para garantizar lectura perfecta sobre cualquier fotografía */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/55 to-navy/25"
        />

        {/* Capa 2: Contenido principal estático (fijo mientras rotan las fotos detrás) */}
        <div className="relative z-10 mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-4 pb-28 pt-16 sm:min-h-[600px] sm:px-6 lg:min-h-[650px] lg:px-8 lg:pb-36 lg:pt-20">
          {/* Guía discreta de foto activa (solo visible mientras src esté vacío) */}
          {!currentHasPhoto && (
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-navy/65 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm lg:absolute lg:right-8 lg:top-8 lg:mb-0">
              <Camera className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
              <span>
                {currentSlide.label} · {currentSlide.recommendedSize}
              </span>
            </div>
          )}

          <div className="max-w-xl">
            {/* Etiqueta superior estilo arji.edu.mx */}
            <div className="inline-flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg bg-orange px-3.5 py-1.5 font-heading text-sm font-bold tracking-wide text-white shadow-sm">
                {COLEGIO.nombre}
              </span>
              <span className="font-heading text-base font-bold text-white drop-shadow-xs">
                Educación y Valores
              </span>
            </div>

            {/* Título estático de alto impacto */}
            <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.06] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[3.75rem]">
              Formación integral con sentido humano y universal
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-100/95 sm:text-lg">
              {COLEGIO.mensajeBienvenida}.
            </p>

            {/* Botón principal estático hacia WhatsApp */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-green px-6 py-3.5 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-green-dark hover:shadow-xl"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Envíanos un mensaje</span>
              </a>
            </div>
          </div>

          {/* Indicadores discretos del carrusel (siempre libres de solapamiento) */}
          <div
            role="tablist"
            aria-label="Seleccionar fotografía de fondo"
            className="mt-10 flex items-center gap-2 lg:absolute lg:bottom-10 lg:left-8 lg:mt-0"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Mostrar diapositiva ${index + 1}: ${slide.label}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-8 bg-white"
                      : "w-2.5 bg-white/40 hover:bg-white/75"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Capa 3: Franja de 3 pilares superpuesta limpiamente por encima del borde inferior del Hero */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="-mt-16 grid grid-cols-1 overflow-hidden rounded-2xl shadow-[0_18px_40px_rgba(21,36,65,0.16)] md:grid-cols-3 lg:-mt-24 lg:ml-auto lg:w-[62%] lg:rounded-none lg:rounded-tl-[2.25rem]">
          {PILARES_HERO.map((pilar) => (
            <div
              key={pilar.numero}
              className={`${PILLAR_BG[pilar.color]} flex flex-col justify-start p-7 text-white sm:p-8`}
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white font-heading text-sm font-extrabold text-navy shadow-xs">
                {pilar.numero}
              </span>
              <h2 className="mt-5 font-heading text-xl font-extrabold leading-tight text-white">
                {pilar.titulo}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/95">
                {pilar.descripcion}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
