import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { COLEGIO } from "@/data/colegio";

export const metadata: Metadata = {
  title: "Vida Escolar",
  description: `Talleres extracurriculares, servicios opcionales y actividades en ${COLEGIO.nombre}.`,
};

export default function VidaEscolarPage() {
  return (
    <>
      <PageBanner
        kicker="Formación integral"
        title="Vida Escolar"
        description="Talleres extracurriculares de Taekwondo y Guitarra, Club de tareas y servicios opcionales."
        breadcrumbLabel="Vida Escolar"
        accentColor="magenta"
      />

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/80 bg-surface p-6 text-sm text-slate-600 sm:p-8">
            Marcador de posición de la Fase 1 para la ruta{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-navy">
              /vida-escolar
            </code>
            . Talleres y servicios opcionales centralizados en{" "}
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
