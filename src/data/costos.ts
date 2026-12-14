/**
 * Costos, colegiaturas, uniformes, documentos requeridos y formas de pago
 * de Colegio Alfred Binet.
 *
 * Para actualizar tarifas en un nuevo ciclo escolar, edita únicamente
 * `CICLO_ESCOLAR` y los montos numéricos de este archivo.
 */

import type { BrandColor } from "./colegio";
import type { NivelEducativoId } from "./oferta";

/** Variable editable para mostrar el ciclo escolar vigente en todo el sitio. */
export const CICLO_ESCOLAR = "Ciclo Escolar Vigente";

export interface ConceptoCosto {
  concepto: string;
  monto: number;
  periodicidad: string;
  detalle?: string;
}

export interface CostosNivel {
  nivelId: NivelEducativoId;
  nombre: string;
  color: BrandColor;
  inscripcion: number;
  /** Exclusivo de Maternal: seguro escolar anual. */
  seguroEscolarAnual?: number;
  /** Exclusivo de Preescolar y Primaria: cuota adyacente anual. */
  cuotaAdyacenteAnual?: number;
  cuotaAdyacenteDetalle?: string;
  /** Colegiatura mensual única (Maternal). */
  colegiaturaMensual?: number;
  /** Esquemas de pago de colegiatura (Preescolar y Primaria). */
  colegiatura12Meses?: number;
  colegiatura10Meses?: number;
  /** Lista estructurada lista para renderizar en tablas o tarjetas. */
  conceptos: ConceptoCosto[];
  mensajeWhatsApp: string;
}

export interface UniformeItem {
  id: string;
  nivelId: NivelEducativoId;
  nivelNombre: string;
  color: BrandColor;
  tipo: "diario" | "deportivo";
  tipoEtiqueta: "Uniforme de diario" | "Uniforme deportivo";
  /**
   * Precio en MXN. Inicialmente en `null` para actualizar en el próximo ciclo.
   */
  precio: number | null;
  estado: string;
  descripcion: string;
}

export interface DocumentoRequerido {
  id: string;
  nombre: string;
  formato?: string;
}

export interface FormaDePago {
  id: string;
  nombre: string;
  descripcion: string;
}

export interface PasoAdmision {
  numero: 1 | 2 | 3;
  titulo: string;
  descripcion: string;
  color: BrandColor;
  muestraDocumentos?: boolean;
}

export const ESTADO_UNIFORME_PENDIENTE = "Próximamente / Consultar por WhatsApp";

/**
 * Formatea un monto numérico a pesos mexicanos (ej. "$1,500.00").
 * Si el monto es `null`, devuelve el texto alternativo indicado.
 */
export function formatMXN(
  monto: number | null,
  fallback = "Consultar por WhatsApp"
): string {
  if (monto === null) {
    return fallback;
  }

  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(monto);
}

export const COSTOS_POR_NIVEL: readonly CostosNivel[] = [
  {
    nivelId: "maternal",
    nombre: "Maternal",
    color: "orange",
    inscripcion: 1500,
    colegiaturaMensual: 2500,
    seguroEscolarAnual: 400,
    conceptos: [
      {
        concepto: "Inscripción",
        monto: 1500,
        periodicidad: "Pago único anual",
      },
      {
        concepto: "Colegiatura mensual",
        monto: 2500,
        periodicidad: "Mensual",
        detalle: "Incluye 8 horas de cuidado, 1 desayuno y 1 comida",
      },
      {
        concepto: "Seguro escolar anual",
        monto: 400,
        periodicidad: "Anual",
      },
    ],
    mensajeWhatsApp:
      "Hola, me gustaría solicitar informes sobre inscripción y costos de Maternal.",
  },
  {
    nivelId: "preescolar",
    nombre: "Preescolar",
    color: "green",
    inscripcion: 2000,
    cuotaAdyacenteAnual: 3500,
    cuotaAdyacenteDetalle: "Seguro escolar, credencial y material escolar",
    colegiatura12Meses: 2822,
    colegiatura10Meses: 3386,
    conceptos: [
      {
        concepto: "Inscripción",
        monto: 2000,
        periodicidad: "Pago único anual",
      },
      {
        concepto: "Cuota adyacente anual",
        monto: 3500,
        periodicidad: "Anual",
        detalle: "Seguro escolar, credencial y material escolar",
      },
      {
        concepto: "Colegiatura (esquema 12 meses)",
        monto: 2822,
        periodicidad: "Mensual (12 pagos)",
      },
      {
        concepto: "Colegiatura (esquema 10 meses)",
        monto: 3386,
        periodicidad: "Mensual (10 pagos)",
      },
    ],
    mensajeWhatsApp:
      "Hola, me gustaría solicitar informes sobre inscripción y costos de Preescolar.",
  },
  {
    nivelId: "primaria",
    nombre: "Primaria",
    color: "blue",
    inscripcion: 2000,
    cuotaAdyacenteAnual: 3500,
    cuotaAdyacenteDetalle: "Seguro escolar, credencial y material escolar",
    colegiatura12Meses: 3136,
    colegiatura10Meses: 3763,
    conceptos: [
      {
        concepto: "Inscripción",
        monto: 2000,
        periodicidad: "Pago único anual",
      },
      {
        concepto: "Cuota adyacente anual",
        monto: 3500,
        periodicidad: "Anual",
        detalle: "Seguro escolar, credencial y material escolar",
      },
      {
        concepto: "Colegiatura (esquema 12 meses)",
        monto: 3136,
        periodicidad: "Mensual (12 pagos)",
      },
      {
        concepto: "Colegiatura (esquema 10 meses)",
        monto: 3763,
        periodicidad: "Mensual (10 pagos)",
      },
    ],
    mensajeWhatsApp:
      "Hola, me gustaría solicitar informes sobre inscripción y costos de Primaria.",
  },
] as const;

/**
 * Catálogo de uniformes estructurado por nivel y tipo (diario y deportivo).
 * Los precios inician en `null` listos para actualizar el próximo ciclo escolar.
 */
export const UNIFORMES: readonly UniformeItem[] = [
  {
    id: "maternal-diario",
    nivelId: "maternal",
    nivelNombre: "Maternal",
    color: "orange",
    tipo: "diario",
    tipoEtiqueta: "Uniforme de diario",
    precio: null,
    estado: ESTADO_UNIFORME_PENDIENTE,
    descripcion: "Uniforme institucional de uso diario para nivel Maternal.",
  },
  {
    id: "maternal-deportivo",
    nivelId: "maternal",
    nivelNombre: "Maternal",
    color: "orange",
    tipo: "deportivo",
    tipoEtiqueta: "Uniforme deportivo",
    precio: null,
    estado: ESTADO_UNIFORME_PENDIENTE,
    descripcion: "Uniforme cómodo para actividades psicomotrices y físicas.",
  },
  {
    id: "preescolar-diario",
    nivelId: "preescolar",
    nivelNombre: "Preescolar",
    color: "green",
    tipo: "diario",
    tipoEtiqueta: "Uniforme de diario",
    precio: null,
    estado: ESTADO_UNIFORME_PENDIENTE,
    descripcion: "Uniforme institucional de uso diario para nivel Preescolar.",
  },
  {
    id: "preescolar-deportivo",
    nivelId: "preescolar",
    nivelNombre: "Preescolar",
    color: "green",
    tipo: "deportivo",
    tipoEtiqueta: "Uniforme deportivo",
    precio: null,
    estado: ESTADO_UNIFORME_PENDIENTE,
    descripcion: "Uniforme para Educación Física y actividades deportivas.",
  },
  {
    id: "primaria-diario",
    nivelId: "primaria",
    nivelNombre: "Primaria",
    color: "blue",
    tipo: "diario",
    tipoEtiqueta: "Uniforme de diario",
    precio: null,
    estado: ESTADO_UNIFORME_PENDIENTE,
    descripcion: "Uniforme institucional de uso diario para nivel Primaria.",
  },
  {
    id: "primaria-deportivo",
    nivelId: "primaria",
    nivelNombre: "Primaria",
    color: "blue",
    tipo: "deportivo",
    tipoEtiqueta: "Uniforme deportivo",
    precio: null,
    estado: ESTADO_UNIFORME_PENDIENTE,
    descripcion: "Uniforme para Educación Física y actividades deportivas.",
  },
] as const;

/** Los 7 documentos requeridos para el proceso de inscripción. */
export const DOCUMENTOS_REQUERIDOS: readonly DocumentoRequerido[] = [
  {
    id: "acta-nacimiento",
    nombre: "Acta de nacimiento",
    formato: "Copia",
  },
  {
    id: "curp",
    nombre: "CURP",
    formato: "Copia",
  },
  {
    id: "ine-tutor-autorizados",
    nombre: "INE del tutor y de las personas autorizadas",
    formato: "Copia",
  },
  {
    id: "boleta-calificaciones",
    nombre: "Boleta de calificaciones",
    formato: "Copia",
  },
  {
    id: "comprobante-domicilio",
    nombre: "Comprobante de domicilio",
    formato: "Copia",
  },
  {
    id: "cartilla-vacunacion",
    nombre: "Cartilla de vacunación",
    formato: "Copia",
  },
  {
    id: "certificado-medico",
    nombre: "Certificado médico con tipo de sangre",
  },
] as const;

/** Formas de pago aceptadas por el colegio. */
export const FORMAS_DE_PAGO: readonly FormaDePago[] = [
  {
    id: "transferencias",
    nombre: "Transferencias bancarias",
    descripcion: "Pago electrónico directo a la cuenta institucional.",
  },
  {
    id: "tarjetas",
    nombre: "Tarjeta de débito y crédito",
    descripcion: "Aceptamos tarjetas bancarias de débito y crédito.",
  },
  {
    id: "depositos",
    nombre: "Depósitos",
    descripcion: "Depósito bancario directo con referencia escolar.",
  },
] as const;

/**
 * Proceso de admisión en 3 pasos (estructura horizontal con línea punteada
 * inspirada en la referencia visual, editable según los pasos exactos del colegio).
 */
export const PASOS_ADMISION: readonly PasoAdmision[] = [
  {
    numero: 1,
    titulo: "Solicita informes y agenda visita",
    descripcion:
      "Escríbenos por WhatsApp para conocer disponibilidad de cupo, horarios y resolver todas tus dudas.",
    color: "green",
  },
  {
    numero: 2,
    titulo: "Entrega de documentación",
    descripcion:
      "Presenta los 7 documentos requeridos para integrar el expediente escolar del alumno.",
    color: "orange",
    muestraDocumentos: true,
  },
  {
    numero: 3,
    titulo: "Inscripción y cuotas",
    descripcion:
      "Confirma tu lugar realizando el pago por transferencia bancaria, tarjeta de débito/crédito o depósito.",
    color: "blue",
  },
] as const;
