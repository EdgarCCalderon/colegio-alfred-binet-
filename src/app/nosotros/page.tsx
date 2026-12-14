import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { COLEGIO } from "@/data/colegio";

export const metadata: Metadata = {
  title: "Nosotros",
  description: `Conoce la misión, visión y objetivo educativo de ${COLEGIO.nombre}.`,
};

export default function NosotrosPage() {
  return (
    <>
      <PageBanner
        kicker="Nuestra identidad"
        title="Nosotros"
        description={`Misión, Visión, Objetivo y principios institucionales de ${COLEGIO.nombre}.`}
        breadcrumbLabel="Nosotros"
        accentColor="navy"
      />

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/80 bg-surface p-6 text-sm text-slate-600 sm:p-8">
            Marcador de posición de la Fase 1 para la ruta{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-navy">
              /nosotros
            </code>
            . Filosofía y principios ya centralizados en{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-navy">
              src/data/colegio.ts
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
