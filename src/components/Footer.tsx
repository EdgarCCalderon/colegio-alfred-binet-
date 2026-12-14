import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import {
  COLEGIO,
  NAVEGACION_PRINCIPAL,
  buildWhatsAppUrl,
  type BrandColor,
} from "@/data/colegio";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./SocialIcons";

interface FooterProps {
  hasLogo?: boolean;
}

const DOT_COLORS: Record<BrandColor, string> = {
  navy: "bg-slate-300",
  green: "bg-green",
  orange: "bg-orange",
  blue: "bg-blue",
  magenta: "bg-magenta",
};

function getSocialIcon(id: "facebook" | "instagram" | "tiktok") {
  switch (id) {
    case "facebook":
      return <FacebookIcon className="h-4 w-4" />;
    case "instagram":
      return <InstagramIcon className="h-4 w-4" />;
    case "tiktok":
      return <TikTokIcon className="h-4 w-4" />;
  }
}

export function Footer({ hasLogo = false }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(COLEGIO.whatsapp.mensajePredeterminado);

  return (
    <footer className="bg-navy text-slate-200">
      {/* Línea superior sutil con los 4 colores de identidad académica */}
      <div aria-hidden="true" className="grid h-1.5 w-full grid-cols-4">
        <div className="bg-orange" />
        <div className="bg-green" />
        <div className="bg-blue" />
        <div className="bg-magenta" />
      </div>

      {/* 4 columnas inspiradas en la estructura editorial y de conversión de arji.edu.mx */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Columna 1: Identidad + redes sociales */}
          <div className="lg:col-span-3">
            <Link href="/" className="inline-flex items-center gap-3">
              {hasLogo ? (
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white p-1">
                  <Image
                    src={COLEGIO.media.logoSrc}
                    alt={COLEGIO.media.logoAlt}
                    fill
                    sizes="48px"
                    className="object-contain p-1"
                  />
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="relative flex h-12 w-12 shrink-0 flex-col items-center justify-center overflow-hidden rounded-full border border-white/15 bg-navy-light text-white"
                >
                  <span className="font-heading text-base font-extrabold tracking-tight leading-none">
                    AB
                  </span>
                  <div className="absolute inset-x-0 bottom-0 grid h-1 grid-cols-4">
                    <span className="bg-orange" />
                    <span className="bg-green" />
                    <span className="bg-blue" />
                    <span className="bg-magenta" />
                  </div>
                </div>
              )}

              <div>
                <p className="font-heading text-lg font-extrabold leading-tight text-white">
                  {COLEGIO.nombre}
                </p>
                <p className="text-xs font-medium text-slate-300">
                  {COLEGIO.ciudadEstado}
                </p>
              </div>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {COLEGIO.mensajeBienvenida}.
            </p>

            {/* Redes sociales + WhatsApp */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {COLEGIO.redesSociales.map((red) => (
                <a
                  key={red.id}
                  href={red.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${red.plataforma} de ${COLEGIO.nombre}: ${red.nombreVisible}`}
                  title={`${red.plataforma} — ${red.nombreVisible}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-all hover:-translate-y-0.5 hover:border-orange hover:bg-orange hover:text-white"
                >
                  {getSocialIcon(red.id)}
                </a>
              ))}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Escribir por WhatsApp al ${COLEGIO.whatsapp.formatoVisible}`}
                title={`WhatsApp — ${COLEGIO.whatsapp.formatoVisible}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-green text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-green-dark"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Columna 2: Contacto, dirección y horarios resumidos */}
          <div className="lg:col-span-4">
            <h2 className="font-heading text-base font-bold text-white">
              Contacto y Horarios
            </h2>

            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <p className="leading-relaxed text-slate-200">
                {COLEGIO.direccion.completa}
              </p>
              <p className="text-xs leading-relaxed text-slate-400">
                {COLEGIO.direccion.referencias}
              </p>

              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                <a
                  href={COLEGIO.direccion.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-orange"
                >
                  <MapPin className="h-4 w-4 text-orange" aria-hidden="true" />
                  <span>Nuestra ubicación</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-green"
                >
                  <Phone className="h-4 w-4 text-green" aria-hidden="true" />
                  <span>{COLEGIO.whatsapp.formatoInternacional}</span>
                </a>
              </div>
            </div>

            {/* Horarios resumidos compactos */}
            <div className="mt-5 rounded-xl border border-white/10 bg-navy-light/55 p-3.5">
              <p className="flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-wider text-blue-soft">
                <Clock className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
                <span>Horarios escolares</span>
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs text-slate-200">
                {COLEGIO.horariosResumen.map((item) => (
                  <li key={item.nivel} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${DOT_COLORS[item.color]}`}
                    />
                    <span>
                      <strong className="text-white">{item.nivel}:</strong>{" "}
                      {item.horario}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Columna 3: Navegación con flechas (estilo editorial Arjí) */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-base font-bold text-white">
              {COLEGIO.nombreCorto}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAVEGACION_PRINCIPAL.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 font-medium text-slate-300 transition-colors hover:text-white"
                  >
                    <ArrowRight
                      className="h-3.5 w-3.5 text-orange transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4: Bloque directo de conversión (referencia Arjí) */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-lg font-extrabold leading-snug text-white">
              Da el primer paso hacia un futuro brillante
            </h2>
            <p className="mt-2 text-xs font-semibold text-orange">
              {COLEGIO.eslogan}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Recibe atención personalizada sobre niveles, horarios, colegiaturas
              e inscripciones directamente por WhatsApp.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-xl bg-green px-5 py-3.5 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-green-dark hover:shadow-lg"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Envíanos un mensaje</span>
            </a>
          </div>
        </div>
      </div>

      {/* Franja legal inferior de alto contraste */}
      <div className="border-t border-white/10 bg-navy-dark">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {COLEGIO.nombre} · {COLEGIO.ciudadEstado}. Todos los derechos
            reservados.
          </p>
          <p>Formación integral: Maternal, Preescolar y Primaria</p>
        </div>
      </div>
    </footer>
  );
}
