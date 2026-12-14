# Colegio Alfred Binet — Sitio Web Informativo

Sitio web informativo multipágina para **Colegio Alfred Binet** (Villahermosa, Tabasco), desarrollado con Next.js (App Router), React, TypeScript y Tailwind CSS.

## Desarrollo local

```bash
npm install
npm run dev
```

*(En Windows PowerShell con política de scripts restringida, usa `npm.cmd run dev`.)*

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Estructura principal

- `src/data/colegio.ts` — Datos institucionales, WhatsApp, dirección, redes sociales, filosofía, slides del Hero y fotos de Misión.
- `src/data/oferta.ts` — Niveles (Maternal, Preescolar, Primaria), campos de la Nueva Escuela Mexicana, materias complementarias y servicios opcionales.
- `src/data/costos.ts` — Ciclo escolar, cuotas por nivel, uniformes, documentos requeridos, formas de pago y pasos de admisión.
- `src/components/` — `Navbar`, `Footer`, `WhatsAppButton`, `ImagePlaceholder`, `HeroCarousel`, `MissionShowcase`, `OfferShowcase`, `SectionHeader`, `PageBanner`.
- `public/images/` — Coloca aquí `logo-alfred-binet.png` y las fotografías oficiales del colegio.

## Despliegue rápido para revisión en equipo

Conecta este repositorio a [Vercel](https://vercel.com/new) para generar automáticamente un enlace público de vista previa en cada `git push` a `main`.
