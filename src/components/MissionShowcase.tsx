import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import {
  COLEGIO,
  MISION_DESTACADOS,
  MISION_FOTOS,
} from "@/data/colegio";
import { ImagePlaceholder } from "./ImagePlaceholder";

export function MissionShowcase() {
  const tieneAnios =
    typeof COLEGIO.aniosExperiencia === "number" &&
    COLEGIO.aniosExperiencia > 0;

  return (
    <section
      aria-labelledby="mision-heading"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Columna izquierda: Collage escalonado de 2 fotos + tarjeta destacada azul superpuesta */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            <div className="grid grid-cols-12 items-start">
              {/* Foto secundaria (izquierda, desplazada hacia abajo) */}
              <div className="col-start-1 col-span-6 row-start-1 mt-20 sm:mt-28">
                <div className="rounded-2xl bg-white shadow-[0_14px_34px_rgba(21,36,65,0.10)]">
                  <ImagePlaceholder
                    src={MISION_FOTOS.secundaria.src}
                    alt={MISION_FOTOS.secundaria.alt}
                    aspectRatio="portrait"
                    label={MISION_FOTOS.secundaria.label}
                    recommendedSize={MISION_FOTOS.secundaria.recommendedSize}
                    accentColor={MISION_FOTOS.secundaria.accentColor}
                  />
                </div>
              </div>

              {/* Foto principal (arriba a la derecha, superpuesta con marco blanco limpio) */}
              <div className="relative z-10 col-start-6 col-span-7 row-start-1">
                <div className="rounded-2xl bg-white p-2 shadow-[0_20px_44px_rgba(21,36,65,0.14)] ring-1 ring-slate-100">
                  <ImagePlaceholder
                    src={MISION_FOTOS.principal.src}
                    alt={MISION_FOTOS.principal.alt}
                    aspectRatio="square"
                    label={MISION_FOTOS.principal.label}
                    recommendedSize={MISION_FOTOS.principal.recommendedSize}
                    accentColor={MISION_FOTOS.principal.accentColor}
                  />
                </div>
              </div>

              {/* Tarjeta azul superpuesta en la intersección inferior (estilo badge de confianza) */}
              <div className="relative z-20 col-start-6 col-span-7 row-start-1 self-end mb-4 -ml-2 sm:col-span-6 sm:mb-7 sm:-ml-3">
                <div className="rounded-xl bg-blue px-5 py-4 text-white shadow-[0_16px_32px_rgba(0,129,204,0.34)] sm:px-6 sm:py-5">
                  {tieneAnios ? (
                    <>
                      <p className="font-heading text-3xl font-extrabold leading-none text-white sm:text-4xl">
                        {COLEGIO.aniosExperiencia}
                      </p>
                      <p className="mt-1.5 font-heading text-sm font-bold leading-snug text-white/95 sm:text-base">
                        años de experiencia
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-heading text-3xl font-extrabold leading-none text-white sm:text-4xl">
                        3 niveles
                      </p>
                      <p className="mt-1.5 font-heading text-sm font-bold leading-snug text-white/95 sm:text-base">
                        Maternal, Preescolar y Primaria
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Columna derecha: Contenido editorial enfocado en la confianza de los padres */}
        <div className="lg:col-span-6">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-blue sm:text-sm">
            Nuestra Misión
          </p>

          <h2
            id="mision-heading"
            className="mt-3 font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]"
          >
            Formar personas con sentido humano y universal
          </h2>

          <p className="mt-5 text-base leading-relaxed text-slate-600">
            {COLEGIO.filosofia.mision}
          </p>

          {/* Dos pilares complementarios lado a lado (espejo visual de la referencia) */}
          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2">
            {MISION_DESTACADOS.map((item, idx) => (
              <div key={item.titulo} className="flex flex-col items-start">
                {idx === 0 ? (
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-soft text-blue ring-4 ring-blue/10"
                  >
                    <Compass className="h-5 w-5" />
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-orange text-white shadow-xs"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </span>
                )}

                <h3 className="mt-4 font-heading text-lg font-extrabold leading-snug text-navy">
                  {item.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.descripcion}
                </p>
              </div>
            ))}
          </div>

          {/* Barra visual de respaldo académico + CTA a /nosotros */}
          <div className="mt-9 border-t border-slate-100 pt-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-navy">
              <span className="font-heading">
                Educación integral · Nueva Escuela Mexicana
              </span>
              <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-magenta">
                Cupo limitado
              </span>
            </div>

            <div
              aria-hidden="true"
              className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
            >
              <div className="h-full w-full rounded-full bg-gradient-to-r from-orange via-green to-blue" />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/nosotros"
                className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3.5 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-md"
              >
                <span>Conoce más sobre nosotros</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/oferta-educativa"
                className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-blue transition-colors hover:text-navy"
              >
                <span>Explorar oferta educativa</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
