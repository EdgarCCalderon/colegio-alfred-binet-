import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { CICLO_ESCOLAR } from "@/data/costos";

export const metadata: Metadata = {
  title: "Costos y Admisiones",
  description: `Inscripciones, colegiaturas, uniformes y requisitos para ${CICLO_ESCOLAR}.`,
};

export default function CostosPage() {
  return (
    <>
      <PageBanner
        kicker={`Admisiones · ${CICLO_ESCOLAR}`}
        title="Costos y Requisitos"
        description="Inscripciones, colegiaturas, uniformes, documentos requeridos y formas de pago aceptadas."
        breadcrumbLabel="Costos"
        accentColor="green"
      />

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/80 bg-surface p-6 text-sm text-slate-600 sm:p-8">
            Marcador de posición de la Fase 1 para la ruta{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-navy">
              /costos
            </code>
            . Tarifas, uniformes, 7 documentos y pasos de admisión centralizados
            en{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-navy">
              src/data/costos.ts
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
