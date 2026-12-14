import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { COLEGIO } from "@/data/colegio";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Ubicación, horarios y atención por WhatsApp de ${COLEGIO.nombre} en ${COLEGIO.ciudadEstado}.`,
};

export default function ContactoPage() {
  return (
    <>
      <PageBanner
        kicker="Atención a familias"
        title="Contacto y Ubicación"
        description={`Visítanos en ${COLEGIO.direccion.completa} o escríbenos por WhatsApp al ${COLEGIO.whatsapp.formatoVisible}.`}
        breadcrumbLabel="Contacto"
        accentColor="orange"
      />

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/80 bg-surface p-6 text-sm text-slate-600 sm:p-8">
            Marcador de posición de la Fase 1 para la ruta{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-navy">
              /contacto
            </code>
            . Dirección, referencias y WhatsApp centralizados en{" "}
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
