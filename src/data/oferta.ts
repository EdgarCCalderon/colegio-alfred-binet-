/**
 * Oferta educativa, materias y servicios opcionales de Colegio Alfred Binet.
 *
 * Puedes actualizar horarios, descripciones, precios de servicios opcionales
 * o rutas de fotografías (campo `src`) en cualquier momento.
 */

import type { BrandColor } from "./colegio";

export type NivelEducativoId = "maternal" | "preescolar" | "primaria";

export interface ImagenConfig {
  /** Déjalo vacío ("") para mostrar el componente ImagePlaceholder con guía de medidas. */
  src: string;
  alt: string;
  label: string;
  recommendedSize: string;
}

export interface NivelEducativo {
  id: NivelEducativoId;
  nombre: string;
  color: BrandColor;
  /** Descripción breve pensada para las tarjetas destacadas en la página de inicio. */
  descripcionCorta: string;
  resumenHorario: string;
  horarioEntrada: string;
  horarioActividades: string;
  duracionCuidado?: string;
  incluye: string[];
  notas?: string[];
  mensajeWhatsApp: string;
  imagen: ImagenConfig;
}

export interface MateriaNEM {
  id: string;
  nombre: string;
  color: BrandColor;
  descripcion: string;
}

export interface MateriaComplementaria {
  id: string;
  nombre: string;
  color: BrandColor;
  descripcion: string;
}

export interface ServicioOpcional {
  id: string;
  nombre: string;
  categoria: "alimentacion" | "apoyo-academico" | "taller-extracurricular";
  color: BrandColor;
  descripcion: string;
  /**
   * Precio mensual o por evento en MXN.
   * Si es `null`, la interfaz mostrará automáticamente "Consultar costo por WhatsApp".
   */
  precio: number | null;
  periodicidad?: string;
  etiquetaSinPrecio: string;
  mensajeWhatsApp: string;
}

export const ETIQUETA_PRECIO_WHATSAPP = "Consultar costo por WhatsApp";

export const NIVELES_EDUCATIVOS: readonly NivelEducativo[] = [
  {
    id: "maternal",
    nombre: "Maternal",
    color: "orange",
    descripcionCorta:
      "8 horas de cuidado diario de 7:00 AM a 3:00 PM, con 1 desayuno y 1 comida incluidos en un ambiente cálido y seguro.",
    resumenHorario: "7:00 AM a 3:00 PM",
    horarioEntrada: "7:00 AM",
    horarioActividades: "7:00 AM a 3:00 PM",
    duracionCuidado: "8 horas de cuidado",
    incluye: [
      "8 horas de cuidado diario en un ambiente cálido y seguro",
      "Incluye 1 desayuno y 1 comida balanceada",
    ],
    notas: ["Traer fruta o verdura para colación"],
    mensajeWhatsApp:
      "Hola, me gustaría solicitar informes sobre el nivel Maternal en Colegio Alfred Binet.",
    imagen: {
      src: "",
      alt: "Estudiantes del nivel Maternal en Colegio Alfred Binet",
      label: "Fotografía de Maternal",
      recommendedSize: "1200 × 900 px",
    },
  },
  {
    id: "preescolar",
    nombre: "Preescolar",
    color: "green",
    descripcionCorta:
      "Despertamos la curiosidad y los primeros aprendizajes con la Nueva Escuela Mexicana, Inglés, Computación, Artes y Educación Física.",
    resumenHorario: "Entrada 7:00 - 8:00 AM · Actividades 8:00 AM a 2:30 PM",
    horarioEntrada: "7:00 AM a 8:00 AM",
    horarioActividades: "8:00 AM a 2:30 PM",
    incluye: [
      "Plan de estudios alineado a la Nueva Escuela Mexicana",
      "Materias complementarias: Computación, Inglés, Artes y Educación Física",
    ],
    mensajeWhatsApp:
      "Hola, me gustaría solicitar informes sobre el nivel Preescolar en Colegio Alfred Binet.",
    imagen: {
      src: "",
      alt: "Estudiantes del nivel Preescolar en Colegio Alfred Binet",
      label: "Fotografía de Preescolar",
      recommendedSize: "1200 × 900 px",
    },
  },
  {
    id: "primaria",
    nombre: "Primaria",
    color: "blue",
    descripcionCorta:
      "Formamos estudiantes autónomos, críticos y creativos con bases académicas sólidas, tecnología, idioma inglés y valores humanos.",
    resumenHorario: "Entrada 7:00 - 8:00 AM · Actividades 8:00 AM a 2:30 PM",
    horarioEntrada: "7:00 AM a 8:00 AM",
    horarioActividades: "8:00 AM a 2:30 PM",
    incluye: [
      "Plan de estudios alineado a la Nueva Escuela Mexicana",
      "Materias complementarias: Computación, Inglés, Artes y Educación Física",
    ],
    mensajeWhatsApp:
      "Hola, me gustaría solicitar informes sobre el nivel Primaria en Colegio Alfred Binet.",
    imagen: {
      src: "",
      alt: "Estudiantes del nivel Primaria en Colegio Alfred Binet",
      label: "Fotografía de Primaria",
      recommendedSize: "1200 × 900 px",
    },
  },
] as const;

/**
 * Cuarta tarjeta destacada para equilibrar la cuadrícula 2×2 del inicio,
 * destacando los talleres extracurriculares y servicios opcionales.
 */
export const DESTACADO_VIDA_ESCOLAR = {
  id: "vida-escolar",
  nombre: "Talleres y Vida Escolar",
  color: "magenta" as BrandColor,
  href: "/vida-escolar" as const,
  descripcionCorta:
    "Potenciamos sus talentos más allá del aula con talleres de Taekwondo y Guitarra, Club de tareas y servicio opcional de alimentos.",
  imagen: {
    src: "",
    alt: "Talleres extracurriculares de Guitarra, Taekwondo y Vida Escolar en Colegio Alfred Binet",
    label: "Fotografía de Talleres y Vida Escolar",
    recommendedSize: "1200 × 900 px",
  },
} as const;

/** Campos formativos oficiales de la Nueva Escuela Mexicana (NEM). */
export const MATERIAS_NEM: readonly MateriaNEM[] = [
  {
    id: "lenguajes",
    nombre: "Lenguajes",
    color: "blue",
    descripcion:
      "Desarrollo de la expresión oral, escrita, artística y comunicativa para dialogar y comprender el entorno.",
  },
  {
    id: "saberes-pensamiento-cientifico",
    nombre: "Saberes y pensamiento científico",
    color: "green",
    descripcion:
      "Curiosidad, indagación, razonamiento matemático y comprensión de fenómenos naturales.",
  },
  {
    id: "etica-naturaleza-sociedades",
    nombre: "Ética, naturaleza y sociedades",
    color: "orange",
    descripcion:
      "Formación ciudadana, respeto por la naturaleza, historia, justicia y convivencia responsable.",
  },
  {
    id: "humano-comunitario",
    nombre: "De lo humano y lo comunitario",
    color: "magenta",
    descripcion:
      "Bienestar socioemocional, identidad, autonomía y participación activa en familia y comunidad.",
  },
] as const;

/** Materias complementarias que enriquecen la formación integral. */
export const MATERIAS_COMPLEMENTARIAS: readonly MateriaComplementaria[] = [
  {
    id: "computacion",
    nombre: "Computación",
    color: "blue",
    descripcion:
      "Habilidades digitales, pensamiento lógico y uso responsable de la tecnología.",
  },
  {
    id: "ingles",
    nombre: "Inglés",
    color: "blue",
    descripcion:
      "Adquisición progresiva del idioma inglés con enfoque comunicativo y práctico.",
  },
  {
    id: "artes",
    nombre: "Artes",
    color: "magenta",
    descripcion:
      "Sensibilidad estética, creatividad y libre expresión a través de disciplinas artísticas.",
  },
  {
    id: "educacion-fisica",
    nombre: "Educación Física",
    color: "orange",
    descripcion:
      "Desarrollo motriz, coordinación, trabajo en equipo y hábitos de vida saludable.",
  },
] as const;

/**
 * Servicios opcionales y talleres extracurriculares.
 * Para publicar un precio en el futuro, cambia `precio: null` por el monto numérico (ej. `precio: 650`).
 */
export const SERVICIOS_OPCIONALES: readonly ServicioOpcional[] = [
  {
    id: "desayuno",
    nombre: "Desayuno",
    categoria: "alimentacion",
    color: "green",
    descripcion:
      "Opción de desayuno escolar saludable pensado para iniciar la jornada con energía.",
    precio: null,
    etiquetaSinPrecio: ETIQUETA_PRECIO_WHATSAPP,
    mensajeWhatsApp:
      "Hola, me gustaría consultar el costo del servicio opcional de Desayuno.",
  },
  {
    id: "comida",
    nombre: "Comida",
    categoria: "alimentacion",
    color: "green",
    descripcion:
      "Servicio opcional de comida balanceada preparada para los estudiantes.",
    precio: null,
    etiquetaSinPrecio: ETIQUETA_PRECIO_WHATSAPP,
    mensajeWhatsApp:
      "Hola, me gustaría consultar el costo del servicio opcional de Comida.",
  },
  {
    id: "club-de-tareas",
    nombre: "Club de tareas",
    categoria: "apoyo-academico",
    color: "blue",
    descripcion:
      "Acompañamiento guiado después de clases para reforzar aprendizajes y hábitos de estudio.",
    precio: null,
    etiquetaSinPrecio: ETIQUETA_PRECIO_WHATSAPP,
    mensajeWhatsApp:
      "Hola, me gustaría consultar el costo y horario del Club de tareas.",
  },
  {
    id: "taller-taekwondo",
    nombre: "Taller extracurricular de Taekwondo",
    categoria: "taller-extracurricular",
    color: "orange",
    descripcion:
      "Disciplina deportiva que fortalece el autocontrol, la confianza, la coordinación y el respeto.",
    precio: null,
    etiquetaSinPrecio: ETIQUETA_PRECIO_WHATSAPP,
    mensajeWhatsApp:
      "Hola, me gustaría consultar informes y costo del Taller extracurricular de Taekwondo.",
  },
  {
    id: "taller-guitarra",
    nombre: "Taller extracurricular de Guitarra",
    categoria: "taller-extracurricular",
    color: "magenta",
    descripcion:
      "Iniciación y práctica musical para estimular la sensibilidad artística, el ritmo y la concentración.",
    precio: null,
    etiquetaSinPrecio: ETIQUETA_PRECIO_WHATSAPP,
    mensajeWhatsApp:
      "Hola, me gustaría consultar informes y costo del Taller extracurricular de Guitarra.",
  },
] as const;
