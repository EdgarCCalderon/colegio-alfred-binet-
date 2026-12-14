"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import {
  COLEGIO,
  NAVEGACION_PRINCIPAL,
  buildWhatsAppUrl,
} from "@/data/colegio";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./SocialIcons";

interface NavbarProps {
  /** Detectado en servidor para evitar 404 si aún no se ha subido el logotipo. */
  hasLogo?: boolean;
}

function getSocialIcon(id: "facebook" | "instagram" | "tiktok") {
  switch (id) {
    case "facebook":
      return <FacebookIcon className="h-3.5 w-3.5" />;
    case "instagram":
      return <InstagramIcon className="h-3.5 w-3.5" />;
    case "tiktok":
      return <TikTokIcon className="h-3.5 w-3.5" />;
  }
}

export function Navbar({ hasLogo = false }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const showLogoImage = hasLogo && !logoError;
  const whatsappUrl = buildWhatsAppUrl(COLEGIO.whatsapp.mensajePredeterminado);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActiveRoute = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Franja superior utilitaria (estructura inspirada en arji.edu.mx) */}
      <div className="bg-navy text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-semibold tracking-wide text-slate-100">
              {COLEGIO.franjaSuperior}
            </span>
            <span className="inline-flex items-center rounded-full bg-orange px-2.5 py-0.5 font-heading text-[11px] font-bold tracking-wide text-white">
              {COLEGIO.eslogan}
            </span>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <div className="flex items-center gap-1.5">
              {COLEGIO.redesSociales.map((red) => (
                <a
                  key={red.id}
                  href={red.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${red.plataforma} de ${COLEGIO.nombre}`}
                  title={`${red.plataforma} — ${red.nombreVisible}`}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-orange text-white transition-all hover:scale-105 hover:bg-orange-dark"
                >
                  {getSocialIcon(red.id)}
                </a>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp de ${COLEGIO.nombre}`}
                title={`WhatsApp — ${COLEGIO.whatsapp.formatoVisible}`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-green text-white transition-all hover:scale-105 hover:bg-green-dark"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
              </a>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-heading text-xs font-bold tracking-wide text-white transition-colors hover:text-green-soft"
            >
              <Phone className="h-3.5 w-3.5 text-green" aria-hidden="true" />
              <span>{COLEGIO.whatsapp.formatoInternacional}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Barra de navegación principal fija (sticky) */}
      <header className="sticky top-0 z-40 border-b border-slate-200/75 bg-white/95 shadow-[0_4px_20px_rgba(21,36,65,0.06)] backdrop-blur-md">
        <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Identidad de marca con separador vertical sutil (referencia visual Arjí) */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex items-center gap-3.5 focus-visible:rounded-xl"
          >
            {showLogoImage ? (
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-slate-200/80">
                <Image
                  src={COLEGIO.media.logoSrc}
                  alt={COLEGIO.media.logoAlt}
                  fill
                  sizes="48px"
                  priority
                  className="object-contain p-0.5 transition-transform duration-300 group-hover:scale-105"
                  onError={() => setLogoError(true)}
                />
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="relative flex h-12 w-12 shrink-0 flex-col items-center justify-center overflow-hidden rounded-full bg-navy text-white shadow-sm ring-2 ring-navy/10 transition-transform duration-300 group-hover:scale-105"
              >
                <span className="font-heading text-base font-extrabold tracking-tight leading-none">
                  AB
                </span>
                <div className="absolute inset-x-0 bottom-0 grid h-1.5 grid-cols-4">
                  <span className="bg-orange" />
                  <span className="bg-green" />
                  <span className="bg-blue" />
                  <span className="bg-magenta" />
                </div>
              </div>
            )}

            <span
              aria-hidden="true"
              className="hidden h-8 w-px bg-slate-200 sm:block"
            />

            <div className="flex flex-col">
              <span className="font-heading text-lg font-extrabold leading-tight text-navy transition-colors group-hover:text-blue sm:text-[1.2rem]">
                {COLEGIO.nombre}
              </span>
              <span className="text-[11px] font-semibold tracking-wide text-slate-500">
                Maternal · Preescolar · Primaria
              </span>
            </div>
          </Link>

          {/* Enlaces limpios de escritorio (estado activo/hover en azul institucional) */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-1.5 lg:flex"
          >
            {NAVEGACION_PRINCIPAL.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3 py-2 font-heading text-sm font-semibold transition-colors ${
                    active ? "text-blue" : "text-navy hover:text-blue"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-blue"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA principal estilo píldora/rectángulo destacado + Menú móvil */}
          <div className="flex items-center gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-xl bg-green px-5 py-3 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-green-dark hover:shadow-md sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Informes WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={
                mobileMenuOpen
                  ? "Cerrar menú de navegación"
                  : "Abrir menú de navegación"
              }
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy transition-colors hover:bg-surface lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Menú móvil responsivo */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-menu"
            className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden"
          >
            <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
              {NAVEGACION_PRINCIPAL.map((item) => {
                const active = isActiveRoute(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 font-heading text-base font-semibold transition-colors ${
                      active
                        ? "bg-blue-soft text-blue"
                        : "text-navy hover:bg-surface hover:text-blue"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-blue"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green px-4 py-3 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-green-dark"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Informes WhatsApp · {COLEGIO.whatsapp.formatoVisible}</span>
              </a>

              <div className="flex items-center justify-center gap-2">
                {COLEGIO.redesSociales.map((red) => (
                  <a
                    key={red.id}
                    href={red.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${red.plataforma} de ${COLEGIO.nombre}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-surface text-navy transition-colors hover:bg-orange hover:text-white"
                  >
                    {getSocialIcon(red.id)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
