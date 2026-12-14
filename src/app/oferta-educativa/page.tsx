import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { COLEGIO } from "@/data/colegio";

export const metadata: Metadata = {
  title: "Oferta Educativa",
  description: `Niveles Maternal, Preescolar y Primaria en ${COLEGIO.nombre}.`,
};

export default function OfertaEducativaPage() {
  return (
    <>
      <PageBanner
        kicker="Nuestra oferta académica"
        title="Oferta Educativa"
        description="Maternal, Preescolar y Primaria con enfoque de la Nueva Escuela Mexicana y materias complementarias."
        breadcrumbLabel="Oferta Educativa"
        accentColor="blue"
      />

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/80 bg-surface p-6 text-sm text-slate-600 sm:p-8">
            Marcador de posición de la Fase 1 para la ruta{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-navy">
              /oferta-educativa
            </code>
            . Niveles, horarios y materias centralizados en{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-navy">
              src/data/oferta.ts
            </code>
            .
            <div className="mt-5">
              <Link
                href="/"
                className="font-heading text-sm font-bold text-blue transition-colors hover:text-navy"
              >
                ← Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
