"use client";

import { COLEGIO, buildWhatsAppUrl } from "@/data/colegio";
import { WhatsAppIcon } from "./SocialIcons";

interface WhatsAppButtonProps {
  /** Permite personalizar el mensaje de WhatsApp si alguna sección lo necesita. */
  mensaje?: string;
}

export function WhatsAppButton({
  mensaje = COLEGIO.whatsapp.mensajePredeterminado,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(mensaje);

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`¿Dudas? Escríbenos por WhatsApp al ${COLEGIO.whatsapp.formatoVisible}`}
        className="group relative flex items-center"
      >
        {/* Tooltip sutil */}
        <span
          role="tooltip"
          className="pointer-events-none mr-3 hidden translate-x-2 whitespace-nowrap rounded-full border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-navy opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:inline-flex"
        >
          ¿Dudas? Escríbenos
        </span>

        {/* Botón circular oficial #66AF44 */}
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green text-white shadow-[0_8px_24px_rgba(102,175,68,0.42)] ring-4 ring-white transition-all duration-200 group-hover:scale-105 group-hover:bg-green-dark group-active:scale-95">
          <WhatsAppIcon className="h-7 w-7" />
        </span>
      </a>
    </div>
  );
}
