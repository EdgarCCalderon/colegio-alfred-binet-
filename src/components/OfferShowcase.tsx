"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";
import { COLORES_MARCA, type BrandColor } from "@/data/colegio";
import { DESTACADO_VIDA_ESCOLAR, NIVELES_EDUCATIVOS } from "@/data/oferta";
import { SectionHeader } from "./SectionHeader";

interface OfferCardData {
  id: string;
  nombre: string;
  descripcion: string;
  href: string;
  color: BrandColor;
  horarioBadge?: string;
  imagen: {
    src: string;
    alt: string;
    label: string;
    recommendedSize: string;
  };
}

const OFFER_CARDS: OfferCardData[] = [
  ...NIVELES_EDUCATIVOS.map((nivel) => ({
    id: nivel.id,
    nombre: nivel.nombre,
    descripcion: nivel.descripcionCorta,
    href: `/oferta-educativa#${nivel.id}`,
    color: nivel.color,
    horarioBadge: nivel.resumenHorario,
    imagen: nivel.imagen,
  })),
  {
    id: DESTACADO_VIDA_ESCOLAR.id,
    nombre: DESTACADO_VIDA_ESCOLAR.nombre,
    descripcion: DESTACADO_VIDA_ESCOLAR.descripcionCorta,
    href: DESTACADO_VIDA_ESCOLAR.href,
    color: DESTACADO_VIDA_ESCOLAR.color,
    horarioBadge: "Taekwondo · Guitarra · Club de tareas",
    imagen: DESTACADO_VIDA_ESCOLAR.imagen,
  },
];

export function OfferShowcase() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      aria-labelledby="oferta-heading"
      className="relative bg-white pb-20 sm:pb-24"
    >
      {/* Banda superior con textura diagonal clara (efecto visual idéntico a la referencia) */}
      <div className="bg-surface-striped pb-36 pt-16 sm:pb-44 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Nuestra oferta educativa"
            title="Excelencia educativa para cada etapa de aprendizaje"
            headingId="oferta-heading"
            description="Acompañamos el crecimiento de tus hijos desde sus primeros pasos en Maternal hasta el cierre de Primaria, complementado con artes, inglés, tecnología y deporte."
            accentColor="blue"
            align="center"
          />
        </div>
      </div>

      {/* Cuadrícula 2×2 superpuesta sobre el borde inferior de la banda superior */}
      <div className="relative z-10 mx-auto -mt-28 max-w-7xl px-4 sm:-mt-32 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {OFFER_CARDS.map((card) => {
            const accentHex = COLORES_MARCA[card.color];
            const hasPhoto =
              Boolean(card.imagen.src.trim()) && !failedImages[card.id];

            return (
              <Link
                key={card.id}
                href={card.href}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface shadow-[0_14px_34px_rgba(21,36,65,0.10)] ring-1 ring-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(21,36,65,0.16)] sm:aspect-[16/11]"
              >
                {/* Fondo: Fotografía real o guía visual limpia en la zona libre derecha */}
                {hasPhoto ? (
                  <>
                    <Image
                      src={card.imagen.src}
                      alt={card.imagen.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [card.id]: true,
                        }))
                      }
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-navy/50 via-navy/10 to-transparent transition-opacity duration-300 group-hover:from-navy/60"
                    />
                  </>
                ) : (
                  <div
                    className="absolute inset-0 flex items-center justify-end p-5 sm:p-8"
                    style={{
                      background: `linear-gradient(135deg, #F8FAFC 0%, ${accentHex}16 100%)`,
                    }}
                  >
                    <div
                      style={{ borderColor: `${accentHex}45` }}
                      className="flex w-[44%] flex-col items-center justify-center rounded-2xl border-2 border-dashed bg-white/75 p-4 text-center backdrop-blur-xs sm:w-[46%] sm:p-5"
                    >
                      <span
                        style={{
                          backgroundColor: `${accentHex}1A`,
                          color: accentHex,
                        }}
                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                      >
                        <Camera className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="mt-2.5 font-heading text-xs font-bold text-navy sm:text-sm">
                        {card.imagen.label}
                      </p>
                      <span
                        style={{ color: accentHex }}
                        className="mt-1 text-[11px] font-semibold"
                      >
                        {card.imagen.recommendedSize}
                      </span>
                    </div>
                  </div>
                )}

                {/* Panel curvo translúcido en esquina inferior izquierda (firma visual de la referencia) */}
                <div
                  style={{ backgroundColor: `${accentHex}E6` }}
                  className="absolute bottom-0 left-0 z-10 flex w-[56%] flex-col justify-between rounded-tr-[4.25rem] px-5 pb-5 pt-7 text-white shadow-lg backdrop-blur-[2px] transition-all duration-300 group-hover:w-[58%] sm:w-[48%] sm:rounded-tr-[5rem] sm:px-7 sm:pb-6 sm:pt-8 sm:group-hover:w-[50%]"
                >
                  <div>
                    <h3 className="font-heading text-xl font-extrabold leading-tight text-white sm:text-2xl">
                      {card.nombre}
                    </h3>
                    <p className="mt-2.5 line-clamp-4 text-xs leading-relaxed text-white/95 sm:text-sm">
                      {card.descripcion}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-2 font-heading text-xs font-extrabold uppercase tracking-wider text-white">
                    <span>Saber más</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
