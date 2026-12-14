/**
 * Datos institucionales y de contacto de Colegio Alfred Binet.
 *
 * Edita este archivo para actualizar teléfonos, dirección, redes sociales,
 * filosofía institucional, pilares destacados o rutas de navegación en todo el sitio.
 */

export type BrandColor = "navy" | "green" | "orange" | "blue" | "magenta";

export interface NavItem {
  label: string;
  href: "/" | "/nosotros" | "/oferta-educativa" | "/vida-escolar" | "/costos" | "/contacto";
}

export interface RedSocial {
  id: "facebook" | "instagram" | "tiktok";
  plataforma: string;
  nombreVisible: string;
  /** Reemplaza esta URL placeholder cuando tengas el enlace oficial definitivo. */
  url: string;
  esPlaceholder: boolean;
}

export interface PilarInstitucional {
  numero: "01" | "02" | "03";
  titulo: string;
  descripcion: string;
  color: BrandColor;
}

export interface ValorInstitucional {
  id: string;
  nombre: string;
  descripcion: string;
  color: BrandColor;
}

export interface HeroSlide {
  id: string;
  /** Ruta en /public (ej. "/images/hero-1.jpg"). Si está vacía muestra un fondo guía animado. */
  src: string;
  alt: string;
  label: string;
  recommendedSize: string;
  accentColor: BrandColor;
}

export interface MisionHighlight {
  titulo: string;
  descripcion: string;
  color: BrandColor;
}

export const COLORES_MARCA: Record<BrandColor, string> = {
  navy: "#152441",
  green: "#66AF44",
  orange: "#F56D17",
  blue: "#0081CC",
  magenta: "#CC007E",
};

export const NAVEGACION_PRINCIPAL: readonly NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Oferta Educativa", href: "/oferta-educativa" },
  { label: "Vida Escolar", href: "/vida-escolar" },
  { label: "Costos", href: "/costos" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const COLEGIO = {
  nombre: "Colegio Alfred Binet",
  nombreCorto: "Alfred Binet",
  ciudadEstado: "Villahermosa, Tabasco",
  franjaSuperior: "Únete a la gran familia Alfred Binet",
  eslogan: "¡Cupo Limitado! ¡Inscríbete ya!",
  mensajeBienvenida:
    "Agradecemos su interés en nuestro colegio, será un placer recibirlos en la gran familia Alfred Binet",

  /**
   * Ruta del logotipo oficial dentro de /public.
   * Cuando subas el archivo a public/images/logo-alfred-binet.png,
   * el Navbar y el Footer lo mostrarán automáticamente en lugar del emblema fallback.
   */
  media: {
    logoSrc: "/images/logo-alfred-binet.png",
    logoAlt: "Logotipo de Colegio Alfred Binet",
  },

  whatsapp: {
    /** Número en formato internacional sin signos ni espacios (52 + 10 dígitos). */
    numero: "529931183732",
    formatoVisible: "993 118 3732",
    formatoInternacional: "(+52) 993 118 3732",
    mensajePredeterminado:
      "Hola, me gustaría solicitar informes sobre inscripciones en el Colegio Alfred Binet.",
  },

  direccion: {
    calle: "Calle 5 No. 116 A",
    colonia: "Col. Gaviotas Norte",
    ciudad: "Villahermosa",
    estado: "Tabasco",
    pais: "México",
    completa:
      "Calle 5 No. 116 A, Col. Gaviotas Norte, Villahermosa, Tabasco, México",
    referencias:
      "Cerca del Malecón Ing. Leandro Rovirosa Wade, entre Calle Benito Juárez y Calle La Bolsa.",
    /** Enlace editable de Google Maps para abrir la ubicación exacta. */
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Calle+5+116+A+Col+Gaviotas+Norte+Villahermosa+Tabasco+Mexico",
  },

  horariosResumen: [
    {
      nivel: "Maternal",
      horario: "7:00 AM a 3:00 PM (8 horas de cuidado)",
      color: "orange" as BrandColor,
    },
    {
      nivel: "Preescolar",
      horario: "Entrada 7:00 - 8:00 AM · Actividades 8:00 AM a 2:30 PM",
      color: "green" as BrandColor,
    },
    {
      nivel: "Primaria",
      horario: "Entrada 7:00 - 8:00 AM · Actividades 8:00 AM a 2:30 PM",
      color: "blue" as BrandColor,
    },
  ],

  redesSociales: [
    {
      id: "facebook",
      plataforma: "Facebook",
      nombreVisible: "Colegio Alfred Binet Vhsa",
      // TODO: Reemplazar con la URL oficial de la página de Facebook
      url: "https://www.facebook.com/colegioalfredbinetvhsa",
      esPlaceholder: true,
    },
    {
      id: "instagram",
      plataforma: "Instagram",
      nombreVisible: "Instagram (por configurar)",
      // TODO: Reemplazar con la URL oficial de Instagram
      url: "https://www.instagram.com/colegioalfredbinet",
      esPlaceholder: true,
    },
    {
      id: "tiktok",
      plataforma: "TikTok",
      nombreVisible: "TikTok (por configurar)",
      // TODO: Reemplazar con la URL oficial de TikTok
      url: "https://www.tiktok.com/@colegioalfredbinet",
      esPlaceholder: true,
    },
  ] satisfies RedSocial[],

  filosofia: {
    mision:
      "Formar personas con sentido humano y universal, desarrollando habilidades en nuestros estudiantes para observar y valorar al mundo a través de la reflexión permanente y la evaluación sistemática, con principios de integridad, sociabilidad, libertad, autonomía, creatividad, tolerancia, justicia e investigación, formando nuevos ciudadanos para un mejor país.",
    vision:
      "Proyectarnos en un futuro inmediato como una institución de alto reconocimiento social, en la cual los padres de familia encuentren el espacio adecuado y seguro para la educación integral de sus hijos, con la intención de formar seres humanos auténticos, íntegros, creativos, competentes y capaces de tomar decisiones por sí mismos.",
    objetivo:
      "Proporcionar un espacio de aprendizaje y de convivencia para la enseñanza de saberes y conocimientos con la participación conjunta de la escuela, la familia y comunidad, que lleve al desarrollo de las capacidades, habilidades e intereses propios del nivel de estudio.",
  },

  /**
   * Dato opcional para la tarjeta azul superpuesta en el collage de Misión.
   * Si lo dejas en `null`, se muestra "3 niveles / Maternal, Preescolar y Primaria".
   * Si agregas un número (ej. `15`), se mostrará automáticamente como "15 años de experiencia".
   */
  aniosExperiencia: null as number | null,
} as const;

/**
 * Fotografías del collage escalonado en la sección "Nuestra Misión" del Inicio.
 * Agrega tus fotos en /public/images/ y actualiza `src`.
 */
export const MISION_FOTOS = {
  principal: {
    src: "",
    alt: "Estudiantes sonriendo en Colegio Alfred Binet",
    label: "Foto Misión · Alumnos en aula o patio",
    recommendedSize: "800 × 800 px",
    accentColor: "blue" as BrandColor,
  },
  secundaria: {
    src: "",
    alt: "Convivencia escolar en Colegio Alfred Binet",
    label: "Foto Misión · Comunidad y actividades",
    recommendedSize: "720 × 960 px",
    accentColor: "orange" as BrandColor,
  },
} as const;

/**
 * Dos pilares destacados junto a la Misión (inspirados en la referencia visual,
 * redactados directamente a partir de la Misión, Visión y Objetivo del colegio).
 */
export const MISION_DESTACADOS: readonly MisionHighlight[] = [
  {
    titulo: "Reflexión y autonomía",
    descripcion:
      "Desarrollamos habilidades para observar y valorar el mundo mediante el pensamiento reflexivo, la creatividad y la toma de decisiones responsables.",
    color: "blue",
  },
  {
    titulo: "Escuela, familia y comunidad",
    descripcion:
      "Un espacio adecuado y seguro de aprendizaje y convivencia donde impulsamos las capacidades, valores e intereses propios de cada etapa.",
    color: "orange",
  },
] as const;

/**
 * Fotografías del carrusel de fondo del Hero (pasan automáticamente detrás
 * del contenido estático principal, tal como en la referencia visual).
 * Coloca tus imágenes en /public/images/ y escribe su ruta en `src`.
 */
export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "hero-1",
    src: "",
    alt: "Estudiantes aprendiendo en aulas de Colegio Alfred Binet",
    label: "Foto Hero 1 · Aula y aprendizaje",
    recommendedSize: "1920 × 1080 px",
    accentColor: "orange",
  },
  {
    id: "hero-2",
    src: "",
    alt: "Convivencia escolar y valores en Colegio Alfred Binet",
    label: "Foto Hero 2 · Convivencia y valores",
    recommendedSize: "1920 × 1080 px",
    accentColor: "green",
  },
  {
    id: "hero-3",
    src: "",
    alt: "Actividades complementarias, artes y deporte en Colegio Alfred Binet",
    label: "Foto Hero 3 · Artes, inglés y deporte",
    recommendedSize: "1920 × 1080 px",
    accentColor: "blue",
  },
] as const;

/**
 * 3 pilares destacados para la franja inferior del Hero (estructura inspirada en arji.edu.mx),
 * fundamentados 100% en la oferta real del Colegio Alfred Binet.
 */
export const PILARES_HERO: readonly PilarInstitucional[] = [
  {
    numero: "01",
    titulo: "Cuidado y Calidez",
    descripcion: "Maternal con 8 horas de cuidado, desayuno y comida incluidos.",
    color: "orange",
  },
  {
    numero: "02",
    titulo: "Formación en Valores",
    descripcion: "Educación humana e integral junto a la familia y comunidad.",
    color: "green",
  },
  {
    numero: "03",
    titulo: "Excelencia Integral",
    descripcion: "Nueva Escuela Mexicana, Inglés, Computación, Artes y Deporte.",
    color: "blue",
  },
] as const;

/**
 * Principios institucionales extraídos textualmente de la Misión oficial del colegio,
 * listos para las secciones de identidad y diferenciadores (Fases 2 y 3).
 */
export const PRINCIPIOS_INSTITUCIONALES: readonly ValorInstitucional[] = [
  {
    id: "integridad-justicia",
    nombre: "Integridad y Justicia",
    descripcion:
      "Promovemos la honestidad, la equidad y el respeto mutuo en cada etapa formativa.",
    color: "navy",
  },
  {
    id: "autonomia-libertad",
    nombre: "Autonomía y Libertad",
    descripcion:
      "Formamos estudiantes seguros y capaces de reflexionar y tomar decisiones por sí mismos.",
    color: "green",
  },
  {
    id: "creatividad-investigacion",
    nombre: "Creatividad e Investigación",
    descripcion:
      "Impulsamos la curiosidad científica, el pensamiento crítico y la expresión artística.",
    color: "magenta",
  },
  {
    id: "sociabilidad-tolerancia",
    nombre: "Sociabilidad y Tolerancia",
    descripcion:
      "Construimos un entorno seguro de convivencia entre escuela, familia y comunidad.",
    color: "blue",
  },
] as const;

/**
 * Construye una URL oficial de WhatsApp (wa.me) con el mensaje prellenado
 * y correctamente codificado para el número del Colegio Alfred Binet.
 */
export function buildWhatsAppUrl(mensaje: string): string {
  const texto = mensaje.trim() || COLEGIO.whatsapp.mensajePredeterminado;
  return `https://wa.me/${COLEGIO.whatsapp.numero}?text=${encodeURIComponent(texto)}`;
}
