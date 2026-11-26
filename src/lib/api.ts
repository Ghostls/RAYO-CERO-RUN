/**
 * VALKYRON GROUP — RAYO CERO API LAYER (V3.5 - CATEGORÍAS LED DE 5 EN 5 AÑOS)
 * Senior Dev: MIA (Valkyron Group)
 * CEO: Lualdo Sciscioli
 * REGLA DE ORO: Código completo sin omisiones. Copy-paste ready.
 *
 * CHANGELOG V3.5 (sobre V3.4):
 * [V3.5-1] BUG FIX CRÍTICO: calcularCategoriaLedCoro() usaba la tabla vieja
 *          ("50-59", Master C 60-69, Master D 70+, nombres sin rango) y
 *          registerRunner() la aplica SIEMPRE al 10K LED Coro, pisando la
 *          categoría enviada por RegistrationForm V38.9. Ahora usa la tabla
 *          oficial "LED · PREMIOS Y CATEGORÍAS" de 5 en 5 años, con nombres
 *          idénticos 1:1 a LED_CATEGORIAS_5 del formulario:
 *            Juvenil (16-19)      · Libre (20-29)
 *            Sub Master A (30-34) · Sub Master B (35-39)
 *            Master A (40-44)     · Master B (45-49)
 *            Master C (50-54)     · Master D (55-59)
 *            Master E (60-64)     · Master F (65-69)
 *            Master G (70+)       · Movilidad Reducida
 * [V3.5-2] LED_CORO_CATEGORIAS exportada: única tabla de rangos de la API.
 * [V3.5-3] Errores de validación legibles: antes un dato inválido mostraba
 *          al usuario el JSON crudo de Zod; ahora "Dato inválido (campo): …".
 * [V3.5-4] Normalización defensiva en el INSERT: nombre/apellido sin espacios
 *          sobrantes y email en minúsculas (índice único case-sensitive).
 * [V3.5-5] getResultsByBib(): ya no falla si el mismo dorsal existe en varias
 *          carreras (el dorsal es único POR carrera). Acepta raceId opcional.
 *          Tolera tiempo_chip nulo o con formato MM:SS sin lanzar excepción.
 * [V3.5-6] calcularPace()/calcularVelocidad(): no devuelven NaN.
 * [V3.5-7] 499 Coro y Caninata: calcularCategoria() sin cambios.
 *          Sin cambios a tablas, rutas, Cashea, pagos ni dorsales.
 *
 * CHANGELOG V3.4 (sobre V3.3):
 * [V3.4-1] Edad por cumpleaños real (sin error por año de 365.25 días).
 * [V3.4-2] Cédula numérica validada después de normalizar caracteres.
 * [V3.4-3] Pace redondeado sin generar segundos "60".
 * [V3.4-4] Consulta de dorsal exige entrada numérica íntegra, sin parseInt parcial.
 * [V3.4-5] Sin nuevas escrituras ni cambios a tablas, rutas, Cashea o dorsales.
 *
 * CHANGELOG V3.3:
 * [V3.3-1] Identificación automática de Cashea a partir de referenciaPago
 *          CASHEA-... enviada por RegistrationForm V38.3.1.
 * [V3.3-2] Guarda metodo_pago="cashea" o "pago_movil" según corresponde.
 * [V3.3-3] Inscripciones nuevas nacen como pago_verificado=false.
 *          El comprobante NO constituye confirmación automática.
 * [V3.3-4] Cashea exige comprobante y referencia interna antes del INSERT.
 * [V3.3-5] Compatibilidad entre nombrePerro/razaPerro y
 *          nombreMascota/razaMascota para Caninata 5K.
 * [V3.3-6] Conserva todas las funciones de resultados y atletismo.
 *
 * CHANGELOG V3.2:
 * [V3.2-1] EVOLUCIÓN: calcularCategoria() ahora usa el sistema estándar
 *          de atletismo venezolano con 9 categorías granulares:
 *          Junior (<16), Juvenil (16-19), Libre (20-29),
 *          Sub Master 30-34, Sub Master 35-39,
 *          Master A (40-49), Master B (50-59), Master C (60-69), Master D (70+)
 *          Alineado con CATEGORY_ORDER del AdminDashboard V4.0.
 * [V3.2-2] Modalidad 4K → "Caminata Recreativa 4K" (sin cambios).
 *          Modalidad 5K → "Caminata Canina / Familiar" (alineado con form V36.10).
 *
 * CHANGELOG V3.1 (base):
 * [V3.1-1] BUG FIX: movilidadReducida → movilidad_reducida en el insert.
 *
 * CHANGELOG V3.0 (base):
 * [V3.0-1] Payload extendido: pagos, mascota, representante.
 * [V3.0-2] Normalización referencia/referenciaPago.
 */

import { z } from "zod";
import { supabase } from "./supabase";

// ─── HELPERS MATEMÁTICOS ────────────────────────────────────────────────────

export function calcularEdad(fechaNacimiento: string): number {
  // Fecha civil (YYYY-MM-DD), sin desfases UTC ni aproximaciones de 365.25 días.
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fechaNacimiento);
  if (!m) return 0;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const birth = new Date(year, month - 1, day);
  if (birth.getFullYear() !== year || birth.getMonth() !== month - 1 || birth.getDate() !== day) return 0;
  const today = new Date();
  let age = today.getFullYear() - year;
  if (today.getMonth() + 1 < month ||
      (today.getMonth() + 1 === month && today.getDate() < day)) age--;
  return Math.max(0, age);
}

export function calcularPace(tiempoSegundos: number, distanciaKm: number): string {
  // [V3.5-6] Distancia no numérica tampoco debe producir "NaN:NaN/km".
  if (!Number.isFinite(distanciaKm) || distanciaKm <= 0) return "0:00/km";
  if (!Number.isFinite(tiempoSegundos) || tiempoSegundos < 0) return "0:00/km";
  const totalSegundos = Math.round(tiempoSegundos / distanciaKm);
  const minutos = Math.floor(totalSegundos / 60);
  const segundos = totalSegundos % 60;
  return `${minutos}:${segundos.toString().padStart(2, "0")}/km`;
}

export function calcularVelocidad(tiempoSegundos: number, distanciaKm: number): number {
  // [V3.5-6] Entradas no numéricas → 0 en lugar de NaN.
  if (!Number.isFinite(tiempoSegundos) || tiempoSegundos <= 0) return 0;
  if (!Number.isFinite(distanciaKm) || distanciaKm <= 0) return 0;
  return parseFloat(((distanciaKm / tiempoSegundos) * 3600).toFixed(4));
}

/**
 * [V3.5-5] Convierte tiempo_chip ("HH:MM:SS" o "MM:SS") a segundos.
 * Devuelve null si el valor es nulo o no tiene un formato reconocible.
 */
function tiempoChipASegundos(tiempo: unknown): number | null {
  if (typeof tiempo !== "string") return null;
  const partes = tiempo.trim().split(":").map(Number);
  if (partes.length < 2 || partes.length > 3) return null;
  if (partes.some((n) => !Number.isFinite(n) || n < 0)) return null;
  const [hh, mm, ss] = partes.length === 3 ? partes : [0, partes[0], partes[1]];
  return hh * 3600 + mm * 60 + ss;
}

/**
 * [V3.2-1] Motor de categorías — sistema estándar atletismo venezolano.
 * 9 categorías granulares por edad + Movilidad Reducida.
 * Alineado con CATEGORY_ORDER del AdminDashboard V4.0.
 * Se conserva para 499 Coro, Caninata y otros canales (NO para LED Coro 10K).
 *
 * Categoría        | Edad
 * -----------------|----------
 * Junior           | < 16
 * Juvenil          | 16 – 19
 * Libre            | 20 – 29
 * Sub Master 30-34 | 30 – 34
 * Sub Master 35-39 | 35 – 39
 * Master A         | 40 – 49
 * Master B         | 50 – 59
 * Master C         | 60 – 69
 * Master D         | 70 +
 */
export function calcularCategoria(
  edad: number,
  genero: "M" | "F",
  movilidadReducida: boolean = false
): string {
  if (movilidadReducida) return "Movilidad Reducida";

  const g = genero === "M" ? "Masculino" : "Femenino";

  if (edad < 16)                return `Junior ${g}`;
  if (edad >= 16 && edad <= 19) return `Juvenil ${g}`;
  if (edad >= 20 && edad <= 29) return `Libre ${g}`;
  if (edad >= 30 && edad <= 34) return `Sub Master (30-34) ${g}`;
  if (edad >= 35 && edad <= 39) return `Sub Master (35-39) ${g}`;
  if (edad >= 40 && edad <= 49) return `Master A ${g}`;
  if (edad >= 50 && edad <= 59) return `Master B ${g}`;
  if (edad >= 60 && edad <= 69) return `Master C ${g}`;
  return `Master D ${g}`; // 70+
}

export function isLedCoroRace(name: string = ""): boolean {
  return /\bcoro\b/i.test(name) && /\bwe\s*run\s*(?:rayocero\b|led\b)/i.test(name);
}

/**
 * [V3.5-2] Tabla oficial "LED · PREMIOS Y CATEGORÍAS" (masculino y femenino).
 * Rangos de 5 en 5 años, ambos extremos inclusive.
 * IMPORTANTE: los nombres deben ser idénticos a LED_CATEGORIAS_5 de
 * RegistrationForm V38.9. Si se cambia uno, cambiar el otro.
 * "Absoluto" no figura: es premiación por llegada general, no por edad.
 */
export const LED_CORO_CATEGORIAS: ReadonlyArray<{ nombre: string; min: number; max: number }> = [
  { nombre: "Juvenil",              min: 16, max: 19 },
  { nombre: "Libre",                min: 20, max: 29 },
  { nombre: "Sub Master A (30-34)", min: 30, max: 34 },
  { nombre: "Sub Master B (35-39)", min: 35, max: 39 },
  { nombre: "Master A (40-44)",     min: 40, max: 44 },
  { nombre: "Master B (45-49)",     min: 45, max: 49 },
  { nombre: "Master C (50-54)",     min: 50, max: 54 },
  { nombre: "Master D (55-59)",     min: 55, max: 59 },
  { nombre: "Master E (60-64)",     min: 60, max: 64 },
  { nombre: "Master F (65-69)",     min: 65, max: 69 },
  { nombre: "Master G (70+)",       min: 70, max: Number.POSITIVE_INFINITY },
];

/**
 * [V3.5-1] Categoría LED Coro 10K — tabla oficial de 5 en 5 años.
 * Menores de 16 no figuran en la tabla: se conserva "Junior".
 */
export function calcularCategoriaLedCoro(
  edad: number,
  genero: "M" | "F",
  movilidadReducida: boolean = false,
): string {
  if (movilidadReducida) return "Movilidad Reducida";

  const g = genero === "M" ? "Masculino" : "Femenino";
  if (!Number.isFinite(edad) || edad < 16) return `Junior ${g}`;

  const rango = LED_CORO_CATEGORIAS.find((c) => edad >= c.min && edad <= c.max);
  return `${rango ? rango.nombre : "Master G (70+)"} ${g}`;
}

// ─── SCHEMA ZOD ─────────────────────────────────────────────────────────────

export const registrationSchema = z.object({
  nombre:   z.string().min(2, "Mínimo 2 caracteres").max(100),
  apellido: z.string().min(2, "Mínimo 2 caracteres").max(100),
  cedula: z
    .string()
    .min(4, "Cédula muy corta")
    .max(15, "Cédula muy larga")
    .transform((val) => val.replace(/\D/g, ""))
    .refine((val) => val.length >= 4 && val.length <= 15, "Cédula inválida: introduce entre 4 y 15 dígitos"),
  email:    z.string().email("Email inválido"),
  telefono: z.string().optional().or(z.literal("")),

  fechaNacimiento: z.string().refine(
    (val) => {
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(val);
      if (!match) return false;
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      if (year < 1900) return false;
      const date = new Date(year, month - 1, day);
      const today = new Date();
      return date.getFullYear() === year && date.getMonth() === month - 1 &&
        date.getDate() === day &&
        date.getTime() <= new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    },
    "Fecha de nacimiento inválida"
  ),

  genero:            z.enum(["M", "F"]),
  talla:             z.enum(["XS", "S", "M", "L", "XL", "XXL", "NA"]),
  movilidadReducida: z.boolean().default(false),
  categoria:         z.string().optional(),
  monto:             z.union([z.number(), z.string()]).optional(),

  // Datos de Pago
  referencia:     z.string().optional(),
  referenciaPago: z.string().optional(),
  bancoOrigen:    z.string().optional(),
  fechaPago:      z.string().optional(),
  metodoPago:     z.string().optional(),
  comprobanteUrl: z.string().optional(),

  // Emergencia / Legales
  contactoEmergencia: z.string().optional(),
  telefonoEmergencia: z.string().optional(),
  aceptaDeslinde:     z.literal(true).optional().default(true),

  // Mascota (Caninata 5K)
  nombreMascota: z.string().optional(),
  razaMascota:   z.string().optional(),
  // Alias utilizados por RegistrationForm para la Caninata.
  nombrePerro:   z.string().optional(),
  razaPerro:     z.string().optional(),

  // Carrera y Modalidad
  race_id:   z.string().uuid("race_id inválido").optional(),
  modalidad: z.enum(["10K", "4K", "5K"]).optional(),
  raceName:  z.string().optional(), // Contexto para calcular la categoría; no se guarda.

  // Representante (doble nomenclatura para compatibilidad)
  nombreRepresentante: z.string().optional(),
  cedulaRepresentante: z.string().optional(),
  repr_nombre:         z.string().optional(),
  repr_apellido:       z.string().optional(),
  repr_cedula:         z.string().optional(),
  repr_telefono:       z.string().optional(),
  repr_email:          z.string().optional(),
  repr_relacion:       z.string().optional(),
});

export type RegistrationFormData = z.infer<typeof registrationSchema>;

// ─── INTERFACES ─────────────────────────────────────────────────────────────

export interface RegistrationResult {
  bib_number: number;
  id: string;
  categoria: string;
}

export interface RunnerResultData {
  bib: string;
  name: string;
  time: string | null;
  pace: string | null;
  rank: number | null;
  categoryRank: number | null;
  category: string;
  totalRunners: number;
  velocidadKmh: number | null;
}

// ─── REGISTRO DE ATLETA ─────────────────────────────────────────────────────

export async function registerRunner(
  formData: RegistrationFormData
): Promise<RegistrationResult> {
  // [V3.5-3] safeParse: un dato inválido produce un mensaje legible para el
  // usuario en lugar del JSON crudo de ZodError.
  const resultado = registrationSchema.safeParse(formData);
  if (!resultado.success) {
    const issue = resultado.error.issues[0];
    const campo = issue && issue.path.length > 0 ? String(issue.path[0]) : "";
    const mensaje = issue?.message || "Datos de inscripción inválidos.";
    throw new Error(campo ? `Dato inválido (${campo}): ${mensaje}` : mensaje);
  }
  const parsed = resultado.data;
  const edad   = calcularEdad(parsed.fechaNacimiento);

  // LED Coro 10K usa la regla oficial también si el formulario envía otro valor.
  // [V3.5-1] La regla oficial es ahora la tabla de 5 en 5 años.
  const aplicaCategoriaLedCoro = Boolean(parsed.race_id)
    && (parsed.modalidad ?? "10K") === "10K"
    && isLedCoroRace(parsed.raceName);
  let categoria = parsed.categoria?.trim() || "";
  if (aplicaCategoriaLedCoro) {
    categoria = calcularCategoriaLedCoro(edad, parsed.genero, parsed.movilidadReducida);
  } else if (!categoria) {
    if (parsed.modalidad === "4K") {
      categoria = "Caminata Recreativa 4K";
    } else if (parsed.modalidad === "5K") {
      categoria = "Caminata Canina / Familiar";
    } else {
      categoria = calcularCategoria(edad, parsed.genero, parsed.movilidadReducida);
    }
  }

  // Normalización doble nomenclatura. V38.3.1 envía referenciaPago.
  const refPago   = (parsed.referenciaPago || parsed.referencia || "").trim();
  const repNombre = parsed.nombreRepresentante || parsed.repr_nombre || null;
  const repCedula = parsed.cedulaRepresentante || parsed.repr_cedula || null;

  // La referencia CASHEA-* es un identificador interno del formulario,
  // NO la referencia real de la transacción en Cashea.
  const esCasheaPorRef = /^CASHEA-[A-Z0-9]+(?:-[A-Z0-9]+)*$/i.test(refPago);
  const metodoDeclarado = (parsed.metodoPago || "").trim().toLowerCase();
  const esCashea = esCasheaPorRef || metodoDeclarado === "cashea";

  // El panel admin V4.8.1 identifica Cashea mediante el prefijo CASHEA-.
  // Sin él, un registro podría ser rotulado incorrectamente como Pago Móvil.
  if (esCashea && !esCasheaPorRef) {
    throw new Error("La inscripción Cashea requiere su identificador interno CASHEA-...; regresa al formulario e inténtalo de nuevo.");
  }
  if (esCashea && !parsed.comprobanteUrl?.trim()) {
    throw new Error("Debes adjuntar el comprobante de la primera cuota de Cashea antes de finalizar la inscripción.");
  }

  // Mantener compatibilidad con otros canales de registro que ya envían
  // metodoPago. En el formulario web, una referencia bancaria implica Pago Móvil.
  const metodoPagoDb = esCashea
    ? "cashea"
    : (metodoDeclarado || (refPago ? "pago_movil" : null));

  // RegistrationForm envía nombrePerro/razaPerro, la API original esperaba
  // nombreMascota/razaMascota; aceptar ambas evita pérdida de datos.
  const nombreMascota = parsed.nombreMascota || parsed.nombrePerro || null;
  const razaMascota = parsed.razaMascota || parsed.razaPerro || null;

  const { data, error } = await supabase
    .from("runners")
    .insert([{
      // Datos personales
      // [V3.5-4] Sin espacios sobrantes; email en minúsculas (índice único).
      nombre:           parsed.nombre.trim(),
      apellido:         parsed.apellido.trim(),
      cedula:           parsed.cedula,
      email:            parsed.email.trim().toLowerCase(),
      telefono:         parsed.telefono || null,
      fecha_nacimiento: parsed.fechaNacimiento,
      genero:           parsed.genero,
      categoria:        categoria,
      talla_camiseta:   parsed.talla,

      // [V3.1-1] snake_case correcto
      movilidad_reducida: parsed.movilidadReducida,

      // Finanzas
      referencia_pago: refPago,
      monto:           parsed.monto          ?? null,
      banco_origen:    parsed.bancoOrigen    ?? null,
      fecha_pago:      parsed.fechaPago      ?? null,
      metodo_pago:     metodoPagoDb,
      comprobante_url: parsed.comprobanteUrl ?? null,
      // La inscripción puede reservar dorsal; el pago exige verificación
      // manual del administrador. Nunca marcar como pagado desde el cliente.
      pago_verificado: false,

      // Emergencia / Deslinde
      contacto_emergencia:  parsed.contactoEmergencia ?? null,
      telefono_emergencia:  parsed.telefonoEmergencia ?? null,
      acepta_deslinde:      true,
      timestamp_aceptacion: new Date().toISOString(),

      // Mascota (Caninata 5K)
      nombre_mascota: nombreMascota,
      raza_mascota:   razaMascota,

      // Carrera y Modalidad
      race_id:   parsed.race_id   ?? null,
      modalidad: parsed.modalidad ?? "10K",

      // Representante (menor de 18)
      repr_nombre:   repNombre,
      repr_apellido: parsed.repr_apellido ?? null,
      repr_cedula:   repCedula,
      repr_telefono: parsed.repr_telefono ?? null,
      repr_email:    parsed.repr_email    ?? null,
      repr_relacion: parsed.repr_relacion ?? null,
    }])
    .select("bib_number, id, categoria")
    .single();

  if (error) {
    // Conservar code, details y hint para mapRegistrationError(): el frontend
    // puede distinguir cédula, email o dorsal duplicado por su constraint real.
    // No reintentar automáticamente el INSERT: un timeout puede ocultar éxito.
    throw error;
  }

  return data as RegistrationResult;
}

// ─── RESULTADOS POR DORSAL ──────────────────────────────────────────────────

/**
 * @param bib     Número de dorsal (solo dígitos).
 * @param raceId  [V3.5-5] Opcional. El dorsal es único POR carrera: si el mismo
 *                número existe en varias carreras, pasar raceId garantiza el
 *                corredor correcto. Sin raceId se prefiere el que tenga resultado.
 */
export async function getResultsByBib(bib: string, raceId?: string): Promise<RunnerResultData> {
  const bibLimpio = bib.trim();
  if (!/^\d+$/.test(bibLimpio)) throw new Error("Dorsal inválido.");
  const bibNum = Number(bibLimpio);
  if (!Number.isSafeInteger(bibNum) || bibNum <= 0) throw new Error("Dorsal inválido.");

  let consulta = supabase
    .from("runners")
    .select(`
      nombre,
      apellido,
      categoria,
      bib_number,
      race_results (
        tiempo_chip,
        velocidad_kmh,
        distancia_km,
        ranking_general,
        ranking_categoria
      )
    `)
    .eq("bib_number", bibNum);

  if (typeof raceId === "string" && raceId) {
    consulta = consulta.eq("race_id", raceId);
  }

  // [V3.5-5] Sin .single(): varias carreras pueden compartir número de dorsal.
  const { data, error } = await consulta.limit(25);

  if (error) throw new Error(error.message);

  const filas = (data as any[] | null) ?? [];
  if (filas.length === 0) {
    throw new Error("Dorsal no encontrado en la base de datos de inscritos.");
  }

  // race_results puede llegar como arreglo (1:N) u objeto (1:1).
  const extraerResultado = (fila: any): any | null => {
    const rr = fila?.race_results;
    if (Array.isArray(rr)) return rr[0] ?? null;
    return rr ?? null;
  };

  const runnerData = filas.find((f) => extraerResultado(f)) ?? filas[0];
  const raceData   = extraerResultado(runnerData);

  const { count } = await supabase
    .from("race_results")
    .select("*", { count: "exact", head: true });

  const base = {
    bib:          String(runnerData.bib_number),
    name:         `${runnerData.nombre} ${runnerData.apellido}`,
    category:     runnerData.categoria,
    totalRunners: count || 0,
  };

  if (!raceData) {
    return {
      ...base,
      time:         null,
      pace:         null,
      rank:         null,
      categoryRank: null,
      velocidadKmh: null,
    };
  }

  // [V3.5-5] tiempo_chip nulo o mal formado ya no lanza excepción.
  const tiempoSeg = tiempoChipASegundos(raceData.tiempo_chip);

  return {
    ...base,
    time:         raceData.tiempo_chip ?? null,
    pace:         tiempoSeg === null ? null : calcularPace(tiempoSeg, Number(raceData.distancia_km)),
    rank:         raceData.ranking_general   ?? null,
    categoryRank: raceData.ranking_categoria ?? null,
    velocidadKmh: raceData.velocidad_kmh     ?? null,
  };
}