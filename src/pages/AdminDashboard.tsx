/**
 * RAYO CERO — ADMIN DASHBOARD (EVOLUTION V4.9 — PERFORMANCE SAFE)
 * Senior Dev: MIA (Valkyron Group)
 * CEO: Lualdo Sciscioli
 * REGLA DE ORO: Evolución sin Destrucción. Código completo. Copy-paste ready.
 *
 * CHANGELOG V4.9 — PERFORMANCE SAFE:
 * [V4.9-1] runners: columnas explícitas (sin gps_track) y paginación completa.
 * [V4.9-2] Evita respuestas obsoletas al cambiar carrera; error visible.
 * [V4.9-3] Cache breve de páginas Storage al inspeccionar comprobantes.
 * [V4.9-4] Telemetría UI: 20 FPS en lugar de re-renderizar a 60 FPS.
 * [V4.9-5] No modifica Cashea, WE CAN MOVE 3K, PDF, pagos, kits ni SQL.
 *
 * CHANGELOG V4.9.4:
 * [V4.9.4-1] Identifica inscripciones administrativas LED con sin_franela.
 * [V4.9.4-2] Alerta visible en entrega de kits, listado, inspección y PDF.
 * [V4.9.4-3] No altera inscripciones existentes ni otras carreras.
 *
 * CHANGELOG V4.10 — PDF AGE / GENDER:
 * [V4.10-1] Incluye fecha_nacimiento en la proyección opcional de runners.
 * [V4.10-2] Calcula edad a la fecha oficial de la carrera (fallback: hoy).
 * [V4.10-3] PDF por defecto seccionado por género y edad exacta.
 * [V4.10-4] Todas las modalidades de PDF incorporan columnas Edad y Género.
 * [V4.10-5] Mantiene reportes por categoría, categoría específica y general.
 * [V4.10-6] Fechas inválidas/faltantes aparecen como N/D, sin detener la exportación.
 *
 * CHANGELOG V4.9.3:
 * [V4.9.3-1] Elimina comprobante_path del SELECT runners: columna ausente (42703).
 * [V4.9.3-2] Conserva comprobante_url y compatibilidad de esquemas.
 * [V4.9.3-3] Sin cambios en Cashea, kits, inscripción, 3K, GPS o pagos.
 *
 * CHANGELOG V4.9.2:
 * [V4.9.2-1] Reintento controlado solo ante columnas opcionales inexistentes
 *              (42703 / PGRST204); muestra diagnósticos reales si el 400 es otro.
 * [V4.9.2-2] Conserva paginación 500 y evita SELECT * / gps_track.
 * [V4.9.2-3] Advertencia visible de campos faltantes sin confundir fallo con 0.
 *
 * CHANGELOG V4.8.2:
 * [V4.8.2-1] Mostrar y buscar el titular de la cuenta Cashea cuando
 *             sea distinto del corredor. Se reutiliza banco_origen ya existente.
 * [V4.8.2-2] Mostrar titular en confirmacion administrativa del pago.
 *
 * CHANGELOG V4.8 (evoluciona sobre V4.7):
 * [V4.8-1] Marca CASHEA leyendo referencia_pago con prefijo CASHEA-.
 * [V4.8-2] Filtro para pagos Cashea / pago móvil sin cambiar schema.
 * [V4.8-3] Ver comprobante almacenado por URL exacta si existe.
 * [V4.8-4] Advertencia antes de aprobar pagos Cashea: cotejar en cuenta Cashea.
 * [V4.8-5] WE CAN MOVE 3K, login/admin, modalidades y otros cobros intactos.
 *
 * CHANGELOG V4.7 (evoluciona sobre V4.6):
 * [V4.7-1] Botón «Salir» cierra efectivamente supabase.auth.signOut({ scope: 'local' }).
 * [V4.7-2] Pantalla de login Supabase Auth integrada cuando no hay sesión.
 * [V4.7-3] Eventos de Auth sincronizan sesión; al cambiar de cuenta se
 *          reinicia el dashboard para consultar el 3K con el UID correcto.
 * [V4.7-4] No borra datos de inscritos, otros usuarios ni localStorage ajeno.
 *
 * CHANGELOG V4.6 (evoluciona sobre V4.5):
 * [V4.6-1] Inicio de sesión Supabase Auth dentro del módulo 3K.
 * [V4.6-2] Diagnóstico diferenciado: sin sesión, cuenta distinta,
 *          ausencia de membresía, o error real de consulta.
 * [V4.6-3] No se confunden inscritos no consultables con cero inscritos.
 * [V4.6-4] Sin contraseñas ni service_role en el frontend. RLS intacto.
 *
 * CHANGELOG V4.5 (evoluciona sobre V4.4):
 * [V4.5-1] WE CAN MOVE 3K: lectura read-only desde we_can_move_registrations,
 *          aislada de runners, dorsales, verificación de pagos y entrega de kits.
 * [V4.5-2] Pestaña 3K MASCOTAS (y filas en TODOS), buscador por
 *          participante/mascota, inspección detallada y exportación PDF independiente.
 * [V4.5-3] Detección de WE RUN RAYOCERO 10K - 5K CORO incluso si el
 *          nombre real no lleva la palabra LED; CORO 499 conserva su alcance.
 * [V4.5-4] Contadores por carrera, manejo explícito de errores/RLS y
 *          consultas paginadas para evitar el límite por defecto de Supabase.
 * SEGURIDAD: aplicar 20261022_we_can_move_admin_read.sql y autenticar al
 *          administrador mediante Supabase Auth; NO exponer service_role.
 *
 * CHANGELOG V4.4 (evoluciona sobre V4.3):
 * [V4.4-1] Modalidad '5K' agregada al tipo. isLedScope() detecta
 *          WE RUN RAYOCERO LED CORO (keyword "led", igual que el terminal).
 * [V4.4-2] TasaConfig: campo "5K Caminata USD" (system_config.costo_5k_usd)
 *          visible y persistido SOLO en scope LED. En LED se oculta el 4K
 *          (esa carrera no tiene 4K). 499 Coro / Caninata: UI y payload
 *          idénticos a V4.3. Guardia NaN/<=0 sobre el costo 5K.
 * [V4.4-3] AtletasList: en scope LED la pestaña secundaria es
 *          "5K CAMINATA" (en lugar de 4K). Badge 5K en columna Modalidad y
 *          en panel de inspección. Reset de pestaña al cambiar de carrera.
 * [V4.4-4] PDFExportModal: filtro 5K en scope LED. CATEGORY_ORDER incluye
 *          'Caminata Recreativa 5K' para que la categoría entre al reporte.
 * [V4.4-5] ModuloRepresentantes: badge 5K (antes todo lo que no era 10K
 *          se pintaba como "4K").
 * [V4.4-FIX1] isCoroScope() no excluía LED: "WE RUN RAYOCERO LED CORO" contiene
 *          "coro" y heredaba header/footer/slug "CORO 499" en PDFs y HQ.
 *          Ahora excluye LED.
 * [V4.4-FIX2] PDFExportModal: el contador de cada botón de modalidad mostraba
 *          filteredAtletas.length para todos. Ahora cuenta por modalidad.
 *
 * Requiere en Supabase (una vez) — ver migración 20260926_led_coro_5k.sql:
 *   ALTER TABLE system_config ADD COLUMN IF NOT EXISTS costo_5k_usd numeric(10,2) NOT NULL DEFAULT 20;
 *   + '5K' en el ENUM de runners.modalidad.
 *
 * CHANGELOG V4.3 (base sin modificaciones):
 * [V4.3-FIX] TasaConfig PER-RACE: fila propia por race_id, siembra desde la
 *          global, UPDATE nunca toca id=1 salvo legacy.
 *
 * CHANGELOG V4.2 (base sin modificaciones):
 * [V4.2-1] getComprobantePublicUrl(): estrategia multi-capa (teléfono primero).
 * [V4.2-2] generateCategoryPDF(): header/footer Coro 499.
 * [V4.2-3] inspectComprobante() recibe scope + teléfono.
 * [V4.2-4] ModuloInscripcionAdmin recibe prop scope.
 *
 * CHANGELOG V4.1 (base sin modificaciones):
 * [V4.1-1] isLegacyRace() — solo 'night fest' es legacy (race_id NULL).
 *
 * CHANGELOG V4.0 (base sin modificaciones):
 * [V4-1..V4-8] Gender badge, scope bar guard, escuadrones scope, etc.
 *
 * CHANGELOG V3.0 (base sin modificaciones):
 * [V3-1..V3-4] AtletasList tabs, TasaConfig 4k, PDFExportModal, etc.
 *
 * CHANGELOG V2.1 (base sin modificaciones):
 * [V2.1-1] EscuadronesList join manual.
 */

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { supabase } from '../lib/supabase';
import {
  ShieldCheck, Settings, LogOut, Activity, RefreshCw, Save, CheckCircle,
  Search, CheckSquare, Eye, X, ShieldAlert, FileText, Trash2, Phone,
  Clock, AlertTriangle, Users, Package, Scan, Radio, Zap, BarChart2,
  ChevronDown, Filter, UserPlus, Gift, Baby
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { RaceForm } from '../components/admin/RaceForm';
import { RouteConfig } from '../components/admin/RouteConfig';
import { ResultsTable } from '../components/admin/ResultsTable';
import logoPrincipal from '../assets/logo.png';
import PreRaceButton from '../components/Preracebutton';
import './RunnerRoster.css';
import EditarCorredor from '../components/admin/EditarCorredor';
import ModuloInscripcionAdmin from '../components/admin/ModuloInscripcionAdmin';

/* ────────────────────────────────────────────────────────────── */
/* TYPES & CONSTANTS                                              */
/* ────────────────────────────────────────────────────────────── */

type Modalidad = '10K' | '4K' | '5K'; // WE CAN MOVE 3K vive en una tabla independiente
type Access3KState = 'checking' | 'signed-out' | 'unauthorized' | 'authorized' | 'error';

interface WeCanMoveRegistration {
  kit_entregado: boolean;
  id: string;
  race_id: string;
  modalidad: '3K';
  evento: 'WE CAN MOVE';
  nombre: string;
  apellido: string;
  cedula: string;
  email: string;
  telefono: string;
  fecha_nacimiento: string;
  genero: 'M' | 'F';
  movilidad_reducida: boolean;
  contacto_emergencia: string | null;
  telefono_emergencia: string | null;
  nombre_mascota: string;
  tipo_mascota: 'Perro' | 'Gato' | 'Otra especie';
  raza_mascota: string;
  estado: 'confirmado';
  created_at: string;
}

interface Runner {
  id: string;
  nombre: string;
  apellido: string;
  cedula: string;
  email?: string;
  telefono?: string;
  talla_camiseta?: string;
  fecha_nacimiento?: string | null; // Edad calculada desde la fecha de nacimiento.
  sin_franela?: boolean; // Promoción LED: kit sin camiseta.
  referencia_pago?: string;
  banco_origen?: string | null; // [V4.8.2] Titular Cashea cuando es ese método
  created_at: string;
  bib_number?: string | number;
  categoria?: string;
  comprobante_url?: string;
  comprobante_path?: string;
  pago_verificado?: boolean;
  rfid_epc?: string | null;
  kit_entregado?: boolean;
  race_id?: string | null;
  modalidad?: Modalidad;
  genero?: 'M' | 'F';
  repr_nombre?:   string | null;
  repr_apellido?: string | null;
  repr_cedula?:   string | null;
  repr_telefono?: string | null;
  repr_email?:    string | null;
  repr_relacion?: string | null;
}

// Proyección para la tabla administrativa: NO descargar gps_track, que puede
// incluir miles de coordenadas y producir respuestas de muchos megabytes.
// Estos campos cubren filtros, inspección de pagos, representantes, kits y PDF.
// Mantener como literal constante: Supabase/PostgREST necesita conocer
// la selección en tiempo de compilación. `.join(',')` la convierte en
// `string` genérico y provoca `GenericStringError[]` / TS2352.
const RUNNER_ADMIN_FIELDS =
  'id,nombre,apellido,cedula,email,telefono,talla_camiseta,fecha_nacimiento,sin_franela,referencia_pago,banco_origen,created_at,bib_number,categoria,comprobante_url,pago_verificado,rfid_epc,kit_entregado,race_id,modalidad,genero,repr_nombre,repr_apellido,repr_cedula,repr_telefono,repr_email,repr_relacion' as const;
const RUNNERS_PAGE_SIZE = 500;

// V4.9.3: Proyección ajustada al esquema real: comprobante_path no existe.
// V4.9.2: Compatibilidad con esquemas de runners que no incluyan TODAS las
// columnas opcionales de la proyección. Evita volver a usar SELECT * / gps_track.
// Cache solo en memoria de la pestaña; ninguna escritura SQL adicional.
const RUNNER_ADMIN_REQUIRED_COLUMNS = new Set([
  'id', 'nombre', 'apellido', 'cedula', 'created_at', 'race_id',
]);
let runnerAdminProjectionCache: string[] | null = null;

type RunnerSelectError = {
  code?: string;
  message?: string;
  details?: string | null;
  hint?: string | null;
};

function missingRunnerOptionalColumn(error: RunnerSelectError, columns: string[]): string | null {
  // 42703 = undefined_column (PostgreSQL); PGRST204 = esquema cache sin columna.
  if (error.code !== '42703' && error.code !== 'PGRST204') return null;
  const text = [error.message, error.details, error.hint].filter(Boolean).join(' ');
  const column = columns.find((name) => {
    if (RUNNER_ADMIN_REQUIRED_COLUMNS.has(name)) return false;
    const boundary = new RegExp(`(^|[^a-zA-Z0-9_])${name}($|[^a-zA-Z0-9_])`, 'i');
    return boundary.test(text);
  });
  return column ?? null;
}

function describeRunnerSelectError(error: RunnerSelectError): string {
  return [
    error.code ? `[${error.code}]` : '[sin código]',
    error.message || 'Consulta de corredores rechazada',
    error.details ? `Detalles: ${error.details}` : '',
    error.hint ? `Sugerencia: ${error.hint}` : '',
  ].filter(Boolean).join(' · ');
}

const BUCKET = 'comprobantes-pago';

/* [V4.2-1] Prefijos de carpeta en el bucket, ordenados por probabilidad */
const STORAGE_PREFIXES = [
  '',            // raíz
  'coro-499/',
  'coro/',
  'lara/',
  'barquisimeto/',
  'comprobantes/',
];

const CATEGORY_ORDER: string[] = [
  'Movilidad Reducida',
  'Junior Masculino', 'Junior Femenino',
  'Juvenil Masculino', 'Juvenil Femenino',
  'Libre Masculino', 'Libre Femenino',
  'Sub Master (30-34) Masculino', 'Sub Master (30-34) Femenino',
  'Sub Master (35-39) Masculino', 'Sub Master (35-39) Femenino',
  'Master A Masculino', 'Master A Femenino',
  'Master B Masculino', 'Master B Femenino',
  'Master C Masculino', 'Master C Femenino',
  'Master D Masculino', 'Master D Femenino',
  'Absoluto Masculino', 'Absoluto Femenino',
  'Caminata Recreativa 4K',
  'Caminata Recreativa 5K', // [V4.4-4] (WE CAN MOVE no participa en runners)
];

const esPagoCashea = (runner: Pick<Runner, "referencia_pago">): boolean =>
  /^CASHEA-/i.test(runner.referencia_pago || "");

/** Identificador persistente de la promoción LED sin franela. */
const hasNoShirt = (runner?: Pick<Runner, 'sin_franela' | 'talla_camiseta'> | null): boolean =>
  runner?.sin_franela === true ||
  (runner?.talla_camiseta || '').trim().toUpperCase() === 'SIN FRANELA';

/**
 * Parse PostgreSQL DATE values without UTC day-shifts. Also accepts DD/MM/YYYY
 * because some legacy records were captured in Venezuelan date format.
 */
const parseLocalDate = (value?: string | null): Date | null => {
  if (!value || typeof value !== 'string') return null;
  const raw = value.trim();
  if (!raw) return null;

  let year: number;
  let month: number;
  let day: number;
  let match = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    year = Number(match[1]);
    month = Number(match[2]);
    day = Number(match[3]);
  } else {
    match = raw.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);
    if (!match) return null;
    day = Number(match[1]);
    month = Number(match[2]);
    year = Number(match[3]);
  }

  const parsed = new Date(year, month - 1, day);
  if (parsed.getFullYear() !== year || parsed.getMonth() !== month - 1 || parsed.getDate() !== day) return null;
  return parsed;
};

const getRunnerAge = (birthDate?: string | null, referenceDate?: string | null): number | null => {
  const birth = parseLocalDate(birthDate);
  const reference = parseLocalDate(referenceDate) ?? new Date();
  if (!birth || birth > reference) return null;

  let age = reference.getFullYear() - birth.getFullYear();
  const beforeBirthday = reference.getMonth() < birth.getMonth() ||
    (reference.getMonth() === birth.getMonth() && reference.getDate() < birth.getDate());
  if (beforeBirthday) age -= 1;
  return age >= 0 ? age : null;
};

const getGenderLabel = (gender?: string | null): string => {
  const normalized = (gender || '').trim().toUpperCase();
  if (['M', 'MASCULINO', 'HOMBRE', 'VARON', 'VARÓN'].includes(normalized)) return 'MASCULINO';
  if (['F', 'FEMENINO', 'MUJER'].includes(normalized)) return 'FEMENINO';
  return 'NO REGISTRADO';
};

const formatAge = (runner: Runner, referenceDate?: string | null): string => {
  const age = getRunnerAge(runner.fecha_nacimiento, referenceDate);
  return age === null ? 'N/D' : String(age);
};

interface RunnerPDFSection {
  key: string;
  label: string;
  runners: Runner[];
  color: [number, number, number];
}

const buildAgeGenderSections = (runners: Runner[], referenceDate?: string | null): RunnerPDFSection[] => {
  const grouped = new Map<string, RunnerPDFSection>();
  for (const runner of runners) {
    const gender = getGenderLabel(runner.genero);
    const age = getRunnerAge(runner.fecha_nacimiento, referenceDate);
    const ageLabel = age === null ? 'EDAD NO REGISTRADA' : `${age} AÑOS`;
    const key = `${gender}|${age === null ? 'NA' : age}`;
    const color: [number, number, number] = gender === 'FEMENINO'
      ? [244, 114, 182]
      : gender === 'MASCULINO' ? [34, 211, 238] : [156, 163, 175];
    const section = grouped.get(key) ?? {
      key,
      label: `${gender} · ${ageLabel}`,
      runners: [],
      color,
    };
    section.runners.push(runner);
    grouped.set(key, section);
  }

  const genderOrder: Record<string, number> = { FEMENINO: 0, MASCULINO: 1, 'NO REGISTRADO': 2 };
  return [...grouped.values()].sort((a, b) => {
    const genderA = a.label.split(' · ')[0];
    const genderB = b.label.split(' · ')[0];
    const genderDiff = (genderOrder[genderA] ?? 9) - (genderOrder[genderB] ?? 9);
    if (genderDiff !== 0) return genderDiff;
    const ageA = Number(a.key.split('|')[1]);
    const ageB = Number(b.key.split('|')[1]);
    if (!Number.isFinite(ageA) && !Number.isFinite(ageB)) return 0;
    if (!Number.isFinite(ageA)) return 1;
    if (!Number.isFinite(ageB)) return -1;
    return ageA - ageB;
  });
};

const getCategoryColor = (categoria: string): [number, number, number] => {
  const c = categoria.toLowerCase();
  if (c.includes('movilidad'))  return [168, 85, 247];
  if (c.includes('caminata'))   return [251, 191, 36];
  if (c.includes('junior'))     return [34, 197, 94];
  if (c.includes('juvenil'))    return [34, 211, 238];
  if (c.includes('libre'))      return [251, 191, 36];
  if (c.includes('30-34'))      return [52, 211, 153];
  if (c.includes('35-39'))      return [16, 185, 129];
  if (c.includes('master a'))   return [249, 115, 22];
  if (c.includes('master b'))   return [239, 68, 68];
  if (c.includes('master c'))   return [236, 72, 153];
  if (c.includes('master d'))   return [99, 102, 241];
  if (c.includes('masculino'))  return [59, 130, 246];
  if (c.includes('femenino'))   return [244, 114, 182];
  return [156, 163, 175];
};

/* ────────────────────────────────────────────────────────────── */
/* [V4-2] GENDER / CATEGORY CONSISTENCY VALIDATOR                */
/* ────────────────────────────────────────────────────────────── */

function validateGenderCategoryConsistency(runner: Runner): string | null {
  const { genero, categoria } = runner;
  if (!genero || !categoria) return null;
  const cat = categoria.toLowerCase();
  if (
    cat.includes('movilidad reducida') ||
    cat.includes('caminata') ||
    cat.includes('caninata')
  ) return null;
  const catHasMasculino = cat.includes('masculino');
  const catHasFemenino  = cat.includes('femenino');
  if (!catHasMasculino && !catHasFemenino) return null;
  if (genero === 'M' && catHasFemenino)
    return `Género M pero categoría tiene "Femenino" — posible error de registro.`;
  if (genero === 'F' && catHasMasculino)
    return `Género F pero categoría tiene "Masculino" — posible error de registro.`;
  return null;
}

/* ────────────────────────────────────────────────────────────── */
/* [V4-3] GENDER MISMATCH BADGE                                   */
/* ────────────────────────────────────────────────────────────── */

const GenderMismatchBadge: React.FC<{ runner: Runner; className?: string }> = ({ runner, className = '' }) => {
  const msg = validateGenderCategoryConsistency(runner);
  if (!msg) return null;
  return (
    <span
      title={msg}
      className={`inline-flex items-center gap-1 text-[8px] font-black uppercase px-2 py-0.5 rounded-full border cursor-help ${className}`}
      style={{ background: 'rgba(239,68,68,0.12)', borderColor: 'rgba(239,68,68,0.35)', color: '#ef4444' }}
    >
      <ShieldAlert size={9} />
      GÉNERO/CAT
    </span>
  );
};

/* ────────────────────────────────────────────────────────────── */
/* RACE SCOPE                                                     */
/* ────────────────────────────────────────────────────────────── */

export interface RaceScope {
  raceId: string | null;
  legacy: boolean;
  name: string;
  isActive: boolean;
  raceDate?: string | null; // Fecha oficial del evento: referencia para calcular edad.
}

/**
 * [V4.1] isLegacyRace — SOLO el WE RUN 10K NIGHT FEST es legacy (race_id NULL).
 */
const isLegacyRace = (name: string) => {
  const n = (name || '').toLowerCase();
  return n.includes('night fest');
};

/**
 * [V4.4-1] Detecta WE RUN RAYOCERO LED CORO.
 * Misma keyword que isLedRunRace() del terminal de inscripciones.
 */
const isLedScope = (scope: RaceScope): boolean => {
  const n = (scope.name || '').toLowerCase();
  // La carrera real en Supabase puede llamarse "WE RUN RAYOCERO 10K - 5K CORO"
  // sin "LED"; evitar confundirla con "CORO 499".
  return /\bled\b/.test(n) ||
    (n.includes('we run rayocero') && n.includes('coro') && !n.includes('499'));
};

/**
 * Detecta si la carrera activa es Coro 499 para estilos y labels.
 * [V4.4-FIX1] Excluye LED: "WE RUN RAYOCERO LED CORO" contiene "coro"
 * y heredaba el branding CORO 499.
 */
const isCoroScope = (scope: RaceScope): boolean =>
  !isLedScope(scope) &&
  (scope.name.toLowerCase().includes('coro') || scope.name.includes('499'));

/* [V4.4-1] Presentación de la modalidad 5K — scope-aware */
const COLOR_5K = '#a78bfa';
const STYLE_5K_BADGE: React.CSSProperties = {
  background: 'rgba(167,139,250,0.07)', borderColor: 'rgba(167,139,250,0.2)', color: COLOR_5K,
};
const get5KLabel = (scope: RaceScope): { short: string; long: string } =>
  isLedScope(scope)
    ? { short: '🚶 5K', long: '🚶 5K Caminata' }
    : { short: '🐕 5K', long: '🐕 5K Caninata' };

const applyScopeFilter = (query: any, scope: RaceScope) => {
  if (scope.legacy) return query.is('race_id', null);
  if (scope.raceId) return query.eq('race_id', scope.raceId);
  return query;
};

/**
 * [V4-8] RaceScopeBar — guard hasAutoSelected
 */
const RaceScopeBar = ({ scope, onChange }: { scope: RaceScope | null; onChange: (s: RaceScope) => void }) => {
  const [races, setRaces]   = useState<any[]>([]);
  const [loading, setLoad]  = useState(true);
  const hasAutoSelected     = useRef(false);

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase
          .from('races')
          .select('id,name,date,inscripciones_abiertas')
          .order('date', { ascending: false });
        if (error) throw error;
        setRaces(data || []);
        if (!hasAutoSelected.current && !scope && data?.length) {
          hasAutoSelected.current = true;
          const activa = data.find(r => r.inscripciones_abiertas) || data[0];
          onChange({
            raceId:   activa.id,
            legacy:   isLegacyRace(activa.name),
            name:     activa.name,
            isActive: !!activa.inscripciones_abiertas,
            raceDate: activa.date ?? null,
          });
        }
      } catch (err) { console.error('[MIA] RaceScopeBar:', err); }
      finally { setLoad(false); }
    })();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) return (
    <div className="mb-8 h-16 rounded-2xl bg-white/[0.02] border border-white/5 animate-pulse flex items-center px-6">
      <span className="text-[9px] text-gray-600 uppercase tracking-widest font-black">Cargando carreras...</span>
    </div>
  );

  return (
    <div className="mb-8 p-4 rounded-2xl bg-black/40 border border-white/10 flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2 mr-2">
        <Filter size={14} className="text-cyan-400" />
        <span className="text-[9px] text-gray-500 uppercase tracking-widest font-black">Carrera:</span>
      </div>
      {races.map(r => {
        const legacy   = isLegacyRace(r.name);
        const selected = scope?.raceId === r.id;
        const isCoro   = isCoroScope({ raceId: r.id, legacy, name: r.name, isActive: !!r.inscripciones_abiertas });
        const activeColor = isCoro ? 'bg-red-600 text-white border-red-600 shadow-lg shadow-red-600/20'
                                   : 'bg-cyan-500 text-black border-cyan-500 shadow-lg shadow-cyan-500/20';
        const archiveColor = isCoro ? 'bg-red-500/20 text-red-300 border-red-500/50'
                                    : 'bg-amber-500/90 text-black border-amber-500 shadow-lg shadow-amber-500/20';
        return (
          <button
            key={r.id}
            onClick={() => onChange({ raceId: r.id, legacy, name: r.name, isActive: !!r.inscripciones_abiertas, raceDate: r.date ?? null })}
            className={`px-5 py-2.5 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all flex items-center gap-2 border ${
              selected
                ? r.inscripciones_abiertas ? activeColor : archiveColor
                : 'bg-white/5 hover:bg-white/10 text-gray-400 border-white/10'
            }`}
          >
            {r.inscripciones_abiertas
              ? <span className={`w-1.5 h-1.5 rounded-full ${selected ? (isCoro ? 'bg-white' : 'bg-black') : 'bg-cyan-400 animate-pulse'}`} />
              : <Clock size={11} />
            }
            {r.name}
            {!r.inscripciones_abiertas && (
              <span className={`text-[8px] px-1.5 py-0.5 rounded ${selected ? 'bg-black/20' : 'bg-white/5'}`}>
                ARCHIVO
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

/* ────────────────────────────────────────────────────────────── */
/* HELPERS                                                        */
/* ────────────────────────────────────────────────────────────── */

const parseTimeToSeconds = (t: any): number => {
  if (!t) return 0;
  if (typeof t === 'string') {
    const p = t.split(':');
    if (p.length === 3) return parseInt(p[0]) * 3600 + parseInt(p[1]) * 60 + parseFloat(p[2]);
    return 0;
  }
  if (typeof t === 'object') return (t.hours || 0) * 3600 + (t.minutes || 0) * 60 + (t.seconds || 0);
  return 0;
};

const formatSeconds = (s: number): string => {
  if (s <= 0) return '--:--:--';
  const h   = Math.floor(s / 3600);
  const m   = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
};

/* ────────────────────────────────────────────────────────────── */
/* [V4.2-1] COMPROBANTE URL — multi-layer resolver               */
/*                                                                */
/* Estrategia de resolución en 2 capas:                          */
/*  1. Prefijos de carpeta por carrera (scope-aware)              */
/*  2. Scan list() con paginación por cada prefijo               */
/*  3. Match flexible: teléfono primero, luego cédula, referencia */
/* ────────────────────────────────────────────────────────────── */

const tryGetPublicUrl = (path: string): string | null => {
  if (!path?.trim()) return null;
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path.trim());
  return data?.publicUrl ?? null;
};

// Cache pequeña por pestaña: evita repetir el mismo storage.search() cuando
// se revisan varios comprobantes. Expira rápido para ver pagos recién subidos.
interface StoragePageCacheEntry {
  timestamp: number;
  names: string[];
}
const STORAGE_PAGE_TTL_MS = 15_000;
const STORAGE_PAGE_CACHE_MAX = 48;
const storagePageCache = new Map<string, StoragePageCacheEntry>();

const listStoragePage = async (prefix: string, offset: number, limit: number): Promise<string[]> => {
  const key = `${prefix}|${offset}|${limit}`;
  const cached = storagePageCache.get(key);
  if (cached && Date.now() - cached.timestamp < STORAGE_PAGE_TTL_MS) {
    return cached.names;
  }

  const { data, error } = await supabase.storage
    .from(BUCKET)
    .list(prefix, { limit, offset, sortBy: { column: 'name', order: 'asc' } });
  if (error) throw error;
  const names = (data ?? []).map(file => file.name);
  storagePageCache.delete(key);
  storagePageCache.set(key, { timestamp: Date.now(), names });
  if (storagePageCache.size > STORAGE_PAGE_CACHE_MAX) {
    const oldest = storagePageCache.keys().next().value;
    if (oldest !== undefined) storagePageCache.delete(oldest);
  }
  return names;
};

const getComprobantePublicUrl = async (
  cedula: string,
  referencia_pago?: string,
  scope?: RaceScope,
  telefono?: string,
): Promise<string | null> => {

  // ── Prefijo prioritario según carrera ────────────────────────
  let scopePrefix = '';
  if (scope) {
    const nm = scope.name.toLowerCase();
    if (nm.includes('coro') || nm.includes('499')) scopePrefix = 'coro-499/';
    else if (nm.includes('lara') || scope.legacy)  scopePrefix = '';
    else scopePrefix = `${nm.replace(/\s+/g, '-').substring(0, 20)}/`;
  }

  const prefixOrder = [
    scopePrefix,
    ...STORAGE_PREFIXES.filter(p => p !== scopePrefix),
  ];

  // ── Patrones de match — teléfono primero ─────────────────────
  const cedulaRaw   = cedula.replace(/^V-?/i, '');
  const cedulaV     = `V${cedulaRaw}`;
  const cedulaVDash = `V-${cedulaRaw}`;
  const ref         = referencia_pago?.toLowerCase()?.trim() ?? '';
  const telefonoRaw = (telefono ?? '').replace(/\D/g, '');

  const matchesFile = (fileName: string): boolean => {
    const n = fileName.toLowerCase();
    if (telefonoRaw && n.startsWith(telefonoRaw)) return true;
    if (cedulaRaw && n.includes(cedulaRaw.toLowerCase())) return true;
    if (cedulaRaw && n.includes(cedulaV.toLowerCase()))   return true;
    if (cedulaRaw && n.includes(cedulaVDash.toLowerCase())) return true;
    if (ref && ref !== 'inscripcion_admin' && n.includes(ref)) return true;
    return false;
  };

  // Scan exacto como en V4.8.2, pero reutilizando durante 15s las páginas
  // ya consultadas. Solo se ejecuta si NO hay comprobante_url válido.
  for (const prefix of prefixOrder) {
    let offset = 0;
    const PS = 200;
    while (true) {
      let names: string[];
      try {
        names = await listStoragePage(prefix || '', offset, PS);
      } catch (err) {
        console.warn('[RAYOCERO] No se pudo listar Storage:', err);
        break; // Mantener búsqueda en los prefijos restantes
      }
      if (names.length === 0) break;

      const foundName = names.find(matchesFile);
      if (foundName) {
        const fullPath = prefix ? `${prefix}${foundName}` : foundName;
        const url = tryGetPublicUrl(fullPath);
        if (url) return url;
      }
      if (names.length < PS) break;
      offset += PS;
    }
  }

  return null;
};

/* ────────────────────────────────────────────────────────────── */
/* PDF EXPORT — [V4.2-2] Coro 499 header + footer                */
/* ────────────────────────────────────────────────────────────── */

type PDFMode            = 'age_gender' | 'segmented' | 'specific' | 'general';
type PDFModalidadFilter = 'todos' | '10K' | '4K' | '5K'; // [V4.4-4] + '5K'

interface PDFExportModalProps {
  atletas: Runner[];
  raceName: string;
  scope: RaceScope;
  onClose: () => void;
}

const generateCategoryPDF = (
  atletas: Runner[],
  selectedCategories: string[],
  mode: PDFMode,
  raceName: string,
  scope: RaceScope,
) => {
  if (atletas.length === 0) {
    alert('No hay corredores para generar el PDF.');
    return;
  }

  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const referenceDate = parseLocalDate(scope.raceDate) ?? new Date();
  const referenceDateLabel = referenceDate.toLocaleDateString('es-VE');

  const origAdd = doc.addPage.bind(doc);
  (doc as any).addPage = function (...args: any[]) {
    origAdd(...args);
    this.setFillColor(5, 5, 5);
    this.rect(0, 0, pageW, pageH, 'F');
    return this;
  };

  const isCoro = isCoroScope(scope);
  const coroLabel = 'CORO 499';
  const accentR = isCoro ? 220 : 34;
  const accentG = isCoro ? 38 : 211;
  const accentB = isCoro ? 38 : 238;

  // Construir secciones sin alterar el conjunto de corredores seleccionado.
  let sections: RunnerPDFSection[] = [];
  if (mode === 'age_gender') {
    sections = buildAgeGenderSections(atletas, scope.raceDate);
  } else if (mode === 'general') {
    sections = [{
      key: 'ALL',
      label: 'LISTADO GENERAL DE ATLETAS',
      runners: [...atletas],
      color: [34, 211, 238],
    }];
  } else {
    const categories = mode === 'specific'
      ? selectedCategories.slice(0, 1)
      : selectedCategories;
    sections = categories.map(category => ({
      key: category,
      label: category,
      runners: atletas.filter(a => (a.categoria || 'Sin categoría') === category),
      color: getCategoryColor(category),
    })).filter(section => section.runners.length > 0);
  }

  if (sections.length === 0) {
    alert('No hay secciones con corredores para exportar.');
    return;
  }

  // ── PORTADA ───────────────────────────────────────────────────
  doc.setFillColor(5, 5, 5);
  doc.rect(0, 0, pageW, pageH, 'F');
  try {
    const img = new Image();
    img.src = logoPrincipal;
    doc.addImage(img, 'PNG', pageW / 2 - 20, 8, 40, 14);
  } catch {}

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(34, 211, 238);
  doc.text('RAYOCERO', pageW / 2, 30, { align: 'center' });

  if (isCoro) {
    doc.setFontSize(18);
    doc.setTextColor(220, 38, 38);
    doc.text(coroLabel, pageW / 2, 38, { align: 'center' });
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(190, 190, 190);
  doc.text(raceName.toUpperCase().substring(0, 100), pageW / 2, isCoro ? 45 : 39, { align: 'center' });
  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  doc.text('Valkyron Group', pageW / 2, isCoro ? 50 : 44, { align: 'center' });

  doc.setDrawColor(accentR, accentG, accentB);
  doc.setLineWidth(0.5);
  doc.line(14, 54, pageW - 14, 54);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(255, 255, 255);
  const title = mode === 'age_gender'
    ? 'REPORTE SECCIONADO POR EDAD Y GÉNERO'
    : mode === 'segmented'
      ? 'REPORTE SEGMENTADO POR CATEGORÍA'
      : mode === 'specific'
        ? `CATEGORÍA: ${selectedCategories[0]?.toUpperCase() ?? ''}`
        : 'LISTADO GENERAL DE ATLETAS';
  doc.text(title, pageW / 2, 64, { align: 'center' });

  const paidCount = atletas.filter(a => a.pago_verificado).length;
  const noBirthDateCount = atletas.filter(a => getRunnerAge(a.fecha_nacimiento, scope.raceDate) === null).length;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(180, 180, 180);
  doc.text(`Total: ${atletas.length}  ·  Pagos verificados: ${paidCount}`, 14, 72);
  doc.text(`Edad calculada al: ${referenceDateLabel}`, 14, 78);
  doc.text(`Sin fecha de nacimiento válida: ${noBirthDateCount}`, pageW - 14, 72, { align: 'right' });
  doc.setTextColor(accentR, accentG, accentB);
  doc.text(isCoro ? coroLabel : raceName.toUpperCase().substring(0, 38), pageW - 14, 78, { align: 'right' });

  // Resumen de las secciones; el propio plugin gestiona los saltos de página.
  autoTable(doc, {
    startY: 84,
    head: [[mode === 'age_gender' ? 'SECCIÓN · GÉNERO Y EDAD' : 'SECCIÓN', 'CORREDORES']],
    body: sections.map(section => [section.label, String(section.runners.length)]),
    theme: 'grid',
    styles: { font: 'helvetica', fontSize: 8, cellPadding: 2.5, textColor: [230, 230, 230], fillColor: [10, 10, 10], lineColor: [45, 45, 45] },
    headStyles: { fillColor: [accentR, accentG, accentB], textColor: [0, 0, 0], fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [18, 18, 18] },
    margin: { left: 14, right: 14, bottom: 14 },
    columnStyles: { 1: { halign: 'center', cellWidth: 35 } },
  });

  // ── DETALLE: una sección por cada género+edad o categoría ─────
  sections.forEach(section => {
    const rows = [...section.runners].sort((a, b) => {
      const bibA = Number(a.bib_number ?? Number.MAX_SAFE_INTEGER);
      const bibB = Number(b.bib_number ?? Number.MAX_SAFE_INTEGER);
      if (bibA !== bibB) return bibA - bibB;
      return `${a.apellido} ${a.nombre}`.localeCompare(`${b.apellido} ${b.nombre}`, 'es');
    });

    doc.addPage();
    const [r, g, b] = section.color;
    doc.setFillColor(r, g, b);
    doc.rect(0, 0, pageW, 18, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(0, 0, 0);
    doc.text(section.label.toUpperCase().substring(0, 90), 14, 12);
    doc.setFontSize(9);
    doc.text(`${rows.length} CORREDORES`, pageW - 14, 12, { align: 'right' });

    autoTable(doc, {
      startY: 23,
      head: [['#', 'Dorsal', 'Corredor', 'Edad', 'Género', 'Cédula', 'Teléfono', 'Talla', 'Pago', 'Kit']],
      body: rows.map((runner, index) => [
        String(index + 1),
        runner.bib_number ? `#${runner.bib_number}` : '---',
        `${runner.nombre} ${runner.apellido}`.toUpperCase(),
        formatAge(runner, scope.raceDate),
        getGenderLabel(runner.genero),
        runner.cedula ? `V-${runner.cedula}` : 'N/A',
        runner.telefono || 'N/A',
        hasNoShirt(runner) ? 'SIN FRANELA' : (runner.talla_camiseta || 'N/A'),
        runner.pago_verificado ? '✓' : '—',
        runner.kit_entregado ? '✓' : '—',
      ]),
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 7,
        cellPadding: 2,
        overflow: 'linebreak',
        textColor: [235, 235, 235],
        lineColor: [45, 45, 45],
        lineWidth: 0.1,
        fillColor: [5, 5, 5],
      },
      headStyles: { fillColor: [r, g, b], textColor: [0, 0, 0], fontStyle: 'bold', fontSize: 7 },
      alternateRowStyles: { fillColor: [15, 15, 15] },
      margin: { left: 10, right: 10, bottom: 13 },
      columnStyles: {
        0: { cellWidth: 8, halign: 'center' },
        1: { cellWidth: 15, halign: 'center' },
        2: { cellWidth: 47 },
        3: { cellWidth: 11, halign: 'center' },
        4: { cellWidth: 23 },
        5: { cellWidth: 22 },
        6: { cellWidth: 23 },
        7: { cellWidth: 23 },
        8: { cellWidth: 13, halign: 'center' },
        9: { cellWidth: 13, halign: 'center' },
      },
      didDrawPage: () => {
        // Repite el título en páginas adicionales de una misma sección.
        const pageNumber = (doc.internal as any).getCurrentPageInfo?.().pageNumber;
        if (pageNumber > 1) {
          doc.setFontSize(6);
          doc.setTextColor(105, 105, 105);
          doc.text(`${section.label.toUpperCase()} · ${raceName.toUpperCase().substring(0, 45)}`, 10, pageH - 7);
        }
      },
    });
  });

  // ── PIE DE PÁGINA ──────────────────────────────────────────────
  const totalPages = (doc.internal as any).getNumberOfPages?.() ?? 1;
  for (let page = 1; page <= totalPages; page++) {
    doc.setPage(page);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6);
    doc.setTextColor(90, 90, 90);
    const footer = isCoro
      ? `CORO 499 · RAYOCERO · EDAD AL ${referenceDateLabel} · Valkyron Group · Pág ${page}/${totalPages}`
      : `RAYOCERO · EDAD AL ${referenceDateLabel} · Valkyron Group · Pág ${page}/${totalPages}`;
    doc.text(footer, pageW / 2, pageH - 4, { align: 'center' });
  }

  const modeSuffix = mode === 'age_gender' ? 'EDAD_GENERO'
    : mode === 'general' ? 'GENERAL'
      : mode === 'specific' ? (selectedCategories[0]?.replace(/\s+/g, '_').toUpperCase() || 'CATEGORIA')
        : 'POR_CATEGORIA';
  const raceSlug = isCoro ? 'CORO499' : raceName.replace(/\s+/g, '_').toUpperCase().substring(0, 14);
  doc.save(`RAYOCERO_${raceSlug}_${modeSuffix}_${Date.now()}.pdf`);
};

/* PDFExportModal — [V4.2-2] recibe scope */
const PDFExportModal: React.FC<PDFExportModalProps> = ({ atletas, raceName, scope, onClose }) => {
  const [mode, setMode]           = useState<PDFMode>('age_gender');
  const [selectedCategory, setSC] = useState('');
  const [modalidadFilter, setMF]  = useState<PDFModalidadFilter>('todos');
  const [isGenerating, setIsGen]  = useState(false);

  // [V4.4-4] LED: 10K + 5K caminata. Resto de carreras: 10K + 4K (V4.3 intacto)
  const isLed = isLedScope(scope);
  const modalidadOptions: PDFModalidadFilter[] = isLed
    ? ['todos', '10K', '5K']
    : ['todos', '10K', '4K'];

  // [V4.4-FIX2] Conteo real por modalidad
  const countByModalidad = useCallback((val: PDFModalidadFilter): number => {
    if (val === 'todos') return atletas.length;
    return atletas.filter(a => a.modalidad === val).length;
  }, [atletas]);

  const filteredAtletas = useMemo(() => {
    if (modalidadFilter === 'todos') return atletas;
    return atletas.filter(a => a.modalidad === modalidadFilter);
  }, [atletas, modalidadFilter]);

  const availableCategories = useMemo(() => {
    const cats = new Set(filteredAtletas.map(a => a.categoria || 'Sin categoría'));
    return CATEGORY_ORDER.filter(c => cats.has(c));
  }, [filteredAtletas]);

  const getModalidadBtnClass = (val: PDFModalidadFilter): string => {
    const base = 'flex-1 py-2.5 rounded-xl border text-[10px] font-black uppercase transition-all';
    if (modalidadFilter !== val) return `${base} bg-white/[0.02] border-white/5 text-gray-500 hover:border-white/10`;
    if (val === '4K')  return `${base} bg-yellow-500/20 border-yellow-500/40 text-yellow-300`;
    if (val === '5K')  return `${base} bg-violet-500/20 border-violet-500/40 text-violet-300`; // [V4.4-4]
    if (val === '10K') return `${base} bg-cyan-500/20 border-cyan-500/40 text-cyan-300`;
    return `${base} bg-white/10 border-white/20 text-white`;
  };

  const genderAgeSections = useMemo(
    () => buildAgeGenderSections(filteredAtletas, scope.raceDate),
    [filteredAtletas, scope.raceDate],
  );

  const pdfModeOptions: { id: PDFMode; label: string; desc: string }[] = [
    { id: 'age_gender', label: 'Seccionado por edad y género', desc: `${genderAgeSections.length} secciones · edad calculada a la fecha de la carrera` },
    { id: 'segmented', label: 'Segmentado por categoría', desc: `${availableCategories.length} categorías · ${filteredAtletas.length} corredores` },
    { id: 'specific', label: 'Categoría específica', desc: 'Solo una categoría' },
    { id: 'general', label: 'Lista general', desc: 'Todos los corredores en una sola tabla' },
  ];

  const handleGenerate = async () => {
    setIsGen(true);
    try {
      let cats: string[] = [];
      if (mode === 'segmented') cats = availableCategories;
      else if (mode === 'specific') {
        if (!selectedCategory) { alert('Selecciona una categoría.'); setIsGen(false); return; }
        cats = [selectedCategory];
      } else if (mode === 'age_gender') {
        cats = [];
      } else {
        cats = [...new Set(filteredAtletas.map(a => a.categoria || 'Sin categoría'))];
      }
      const label = modalidadFilter === 'todos' ? '' : ` (${modalidadFilter})`;
      generateCategoryPDF(filteredAtletas, cats, mode, raceName + label, scope);  // [V4.2-2]
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setIsGen(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md">
      <div className="bg-[#0a0a0a] border border-cyan-500/30 rounded-3xl p-8 max-w-lg w-full shadow-2xl animate-in zoom-in-95">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-xl font-black text-white uppercase italic tracking-widest">Exportar PDF</h3>
            <p className="text-[9px] text-gray-500 uppercase tracking-widest mt-1">
              {isCoroScope(scope) ? '🔴 CORO 499' : raceName} · Selecciona el modo
            </p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white"><X size={20} /></button>
        </div>
        <div className="mb-5">
          <p className="text-[9px] text-cyan-400 font-black uppercase tracking-widest mb-3">Modalidad</p>
          <div className="flex gap-2">
            {modalidadOptions.map(val => {
              // [V4.4-4] labels/subs con 5K scope-aware
              const labels: Record<PDFModalidadFilter, string> = {
                todos: 'TODOS', '10K': '🏃 10K', '4K': '🚶 4K', '5K': get5KLabel(scope).short,
              };
              const subs: Record<PDFModalidadFilter, string> = {
                todos: ' atletas', '10K': ' Carrera', '4K': ' Caminata',
                '5K': isLed ? ' Caminata' : ' Caninata',
              };
              return (
                <button key={val} onClick={() => setMF(val)} className={getModalidadBtnClass(val)}>
                  {labels[val]}
                  {/* [V4.4-FIX2] antes: filteredAtletas.length en todos los botones */}
                  <span className="text-[8px] opacity-60 block">{countByModalidad(val)}{subs[val]}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="space-y-3 mb-6">
          {pdfModeOptions.map(opt => (
            <button key={opt.id} onClick={() => setMode(opt.id)}
              className={`w-full text-left p-4 rounded-2xl border transition-all ${mode === opt.id ? 'bg-cyan-500/10 border-cyan-500/40 text-white' : 'bg-white/[0.02] border-white/5 text-gray-400 hover:border-white/10'}`}>
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full border-2 flex-shrink-0 ${mode === opt.id ? 'bg-cyan-400 border-cyan-400' : 'border-gray-600'}`} />
                <div>
                  <p className="text-xs font-black uppercase">{opt.label}</p>
                  <p className="text-[9px] text-gray-500 mt-0.5">{opt.desc}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
        {mode === 'specific' && (
          <div className="mb-6 animate-in slide-in-from-top-2">
            <label className="text-[10px] text-cyan-400 font-black uppercase tracking-widest mb-2 block">Categoría</label>
            <div className="relative">
              <select value={selectedCategory} onChange={e => setSC(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white text-xs font-bold outline-none focus:border-cyan-500/50 appearance-none cursor-pointer">
                <option value="">— Seleccionar —</option>
                {availableCategories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
        )}
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl bg-white/5 font-bold hover:bg-white/10 text-xs uppercase">Cancelar</button>
          <button onClick={handleGenerate} disabled={isGenerating}
            className="flex-1 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black uppercase text-xs tracking-widest disabled:opacity-50 flex items-center justify-center gap-2">
            {isGenerating ? <RefreshCw size={14} className="animate-spin" /> : <FileText size={14} />}
            {isGenerating ? 'Generando...' : 'Generar PDF'}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

/* ────────────────────────────────────────────────────────────── */
/* MÓDULO ENTREGA KITS                                            */
/* ────────────────────────────────────────────────────────────── */

const ModuloEntregaKits = ({ scope }: { scope: RaceScope }) => {
  const [bibInput, setBibInput]       = useState('');
  const [epcInput, setEpcInput]       = useState('');
  const [activeRunner, setActiveRunner] = useState<Runner | null>(null);
  const [statusMsg, setStatusMsg]     = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [isLoading, setIsLoading]     = useState(false);
  const epcRef = useRef<HTMLInputElement>(null);

  const searchRunner = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!bibInput) return;
    setIsLoading(true); setStatusMsg(null); setActiveRunner(null);
    let q = supabase.from('runners').select('id,bib_number,nombre,apellido,cedula,categoria,rfid_epc,talla_camiseta').eq('bib_number', parseInt(bibInput, 10));
    q = applyScopeFilter(q, scope);
    const { data, error } = await q.maybeSingle();
    setIsLoading(false);
    if (error || !data) { setStatusMsg({ text: `Dorsal #${bibInput} no localizado.`, type: 'error' }); return; }
    if (data.rfid_epc) { setStatusMsg({ text: `ALERTA: Dorsal ${data.bib_number} ya tiene chip (${data.rfid_epc}).`, type: 'error' }); return; }
    setActiveRunner(data as Runner);
    setStatusMsg({ text: 'Identidad confirmada. Escanear chip.', type: 'info' });
    setTimeout(() => epcRef.current?.focus(), 100);
  };

  const handleEpcScan = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    if (!activeRunner || !epcInput) return;
    setIsLoading(true);
    const { error } = await supabase.from('runners').update({ rfid_epc: epcInput }).eq('id', activeRunner.id);
    setIsLoading(false);
    if (error) { setStatusMsg({ text: `Falla: ${error.message}`, type: 'error' }); setEpcInput(''); }
    else { setStatusMsg({ text: `EXITOSO: Chip asignado Dorsal #${activeRunner.bib_number}`, type: 'success' }); setBibInput(''); setEpcInput(''); setActiveRunner(null); }
  };

  return (
    <div className="max-w-4xl mx-auto bg-black/40 border border-cyan-500/20 rounded-2xl p-8 shadow-2xl relative overflow-hidden animate-in fade-in">
      <div className="absolute top-0 right-0 bg-cyan-500/10 text-cyan-400 font-black text-xs px-4 py-2 rounded-bl-2xl border-b border-l border-cyan-500/20">ENLACE RFID · {scope.name.toUpperCase()}</div>
      <h3 className="text-xl font-black text-white uppercase italic tracking-widest flex items-center gap-3 mb-8"><Package className="text-cyan-400" /> Centro de Aprovisionamiento</h3>
      {statusMsg && <div className={`p-4 mb-8 rounded-xl border font-mono text-xs uppercase font-bold tracking-wider ${statusMsg.type === 'success' ? 'bg-green-500/10 border-green-500/30 text-green-400' : statusMsg.type === 'error' ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'}`}>{statusMsg.text}</div>}
      <form onSubmit={searchRunner} className="flex gap-4 mb-8">
        <div className="flex-1">
          <label className="text-[10px] text-cyan-400 font-black uppercase tracking-widest mb-2 block">Número de Dorsal</label>
          <input type="number" value={bibInput} onChange={e => setBibInput(e.target.value)} disabled={activeRunner !== null}
            className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-5 py-4 text-2xl font-black text-white outline-none focus:border-cyan-500/50 disabled:opacity-50" placeholder="0001" autoFocus />
        </div>
        <div className="flex items-end">
          <button type="submit" disabled={!bibInput || isLoading || activeRunner !== null}
            className="h-[64px] px-8 flex items-center justify-center gap-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black uppercase tracking-[0.2em] disabled:opacity-50">
            {isLoading && !activeRunner ? <RefreshCw className="animate-spin" size={18} /> : <Search size={18} />} Localizar
          </button>
        </div>
      </form>
      {activeRunner && (
        <div className="space-y-6 border-t border-white/10 pt-8 animate-in slide-in-from-bottom-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/[0.02] border border-white/5 p-5 rounded-xl">
              <p className="text-[9px] text-gray-500 uppercase font-black tracking-widest mb-1">Objetivo</p>
              <p className="text-lg font-black text-white uppercase">{activeRunner.nombre} {activeRunner.apellido}</p>
              <p className="text-xs text-cyan-400 font-mono mt-1">CI: V-{activeRunner.cedula}</p>
            </div>
            <div className="bg-white/[0.02] border border-white/5 p-5 rounded-xl flex flex-col justify-center">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[9px] text-gray-500 uppercase font-black">Categoría:</span>
                <span className="text-xs text-white font-bold">{activeRunner.categoria || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[9px] text-gray-500 uppercase font-black">Talla:</span>
                <span className="text-xs bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded font-black">{activeRunner.talla_camiseta || 'N/A'}</span>
              </div>
            </div>
          </div>
          <div className="bg-cyan-900/10 border-2 border-dashed border-cyan-500/30 rounded-xl p-6 relative">
            <label className="text-[10px] text-cyan-400 font-black uppercase tracking-widest mb-4 flex items-center gap-2">
              <Scan size={14} /> Código EPC
            </label>
            <input ref={epcRef} type="text" value={epcInput} onChange={e => setEpcInput(e.target.value)} onKeyDown={handleEpcScan} disabled={isLoading}
              className="w-full bg-transparent border-b-2 border-cyan-500/50 pb-2 text-center text-xl font-mono text-white outline-none focus:border-cyan-400 placeholder-cyan-500/20"
              placeholder="[ APROXIME EL CHIP AL LECTOR ]" />
            <p className="text-center text-[9px] text-gray-500 uppercase mt-4">El sensor enlazará automáticamente.</p>
          </div>
          <div className="flex justify-end">
            <button onClick={() => { setActiveRunner(null); setBibInput(''); }} className="text-[10px] uppercase font-black tracking-widest text-red-500 hover:text-red-400">[ Abortar ]</button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ────────────────────────────────────────────────────────────── */
/* MÓDULO CHEQUEO KITS                                            */
/* ────────────────────────────────────────────────────────────── */

const ModuloChequeoKits = ({ scope }: { scope: RaceScope }) => {
  const [bibInput, setBibInput]         = useState('');
  const [activeRunner, setActiveRunner] = useState<Runner | null>(null);
  const [statusMsg, setStatusMsg]       = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [isLoading, setIsLoading]       = useState(false);
  const [stats, setStats]               = useState({ total: 0, entregados: 0, pendientes: 0, sinFranela: 0 });
  const bibRef = useRef<HTMLInputElement>(null);

  const fetchStats = useCallback(async () => {
    let q = (supabase as any).from('runners').select('kit_entregado,sin_franela');
    q = applyScopeFilter(q, scope);
    const { data } = await q;
    if (data) {
      const e = data.filter((r: any) => r.kit_entregado).length;
      const sinFranela = data.filter((r: any) => r.sin_franela === true).length;
      setStats({ total: data.length, entregados: e, pendientes: data.length - e, sinFranela });
    }
  }, [scope.raceId, scope.legacy]);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  const searchRunner = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!bibInput.trim()) return;
    setIsLoading(true); setStatusMsg(null); setActiveRunner(null);
    let q = (supabase as any).from('runners').select('id,bib_number,nombre,apellido,cedula,categoria,talla_camiseta,sin_franela,kit_entregado,pago_verificado').eq('bib_number', parseInt(bibInput, 10));
    q = applyScopeFilter(q, scope);
    const { data, error } = await q.maybeSingle();
    setIsLoading(false);
    if (error || !data) { setStatusMsg({ text: `Dorsal #${bibInput} no encontrado.`, type: 'error' }); return; }
    setActiveRunner(data as Runner);
    if (data.kit_entregado) {
      setStatusMsg({
        text: `⚠️ El kit del Dorsal #${data.bib_number} ya fue entregado.${hasNoShirt(data) ? ' · PROMOCIÓN SIN FRANELA' : ''}`,
        type: 'error',
      });
    } else if (hasNoShirt(data)) {
      setStatusMsg({ text: 'PROMOCIÓN SIN FRANELA: entregar el kit sin camiseta.', type: 'info' });
    } else {
      setStatusMsg({ text: 'Atleta identificado. Confirme la entrega.', type: 'info' });
    }
  };

  const confirmarEntrega = async () => {
    if (!activeRunner) return;
    setIsLoading(true);
    const { error } = await supabase.from('runners').update({ kit_entregado: true }).eq('id', activeRunner.id);
    setIsLoading(false);
    if (error) setStatusMsg({ text: `Error: ${error.message}`, type: 'error' });
    else {
      setStatusMsg({
        text: `✅ KIT ENTREGADO${hasNoShirt(activeRunner) ? ' · SIN FRANELA' : ''} — #${activeRunner.bib_number} ${activeRunner.nombre} ${activeRunner.apellido}`,
        type: 'success',
      });
      setActiveRunner(null); setBibInput(''); fetchStats();
      setTimeout(() => { setStatusMsg(null); bibRef.current?.focus(); }, 2500);
    }
  };

  const deshacerEntrega = async () => {
    if (!activeRunner) return;
    setIsLoading(true);
    const { error } = await supabase.from('runners').update({ kit_entregado: false }).eq('id', activeRunner.id);
    setIsLoading(false);
    if (!error) { setStatusMsg({ text: `Revertido Dorsal #${activeRunner.bib_number}`, type: 'info' }); setActiveRunner(null); setBibInput(''); fetchStats(); }
  };

  const pct = stats.total > 0 ? Math.round((stats.entregados / stats.total) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-black/40 border border-white/10 rounded-2xl p-5 text-center"><p className="text-[9px] text-gray-500 uppercase font-black mb-1">Total</p><p className="text-3xl font-black italic text-white">{stats.total}</p></div>
        <div className="bg-black/40 border border-green-500/20 rounded-2xl p-5 text-center"><p className="text-[9px] text-gray-500 uppercase font-black mb-1">Entregados</p><p className="text-3xl font-black italic text-green-400">{stats.entregados}</p></div>
        <div className="bg-black/40 border border-yellow-500/20 rounded-2xl p-5 text-center"><p className="text-[9px] text-gray-500 uppercase font-black mb-1">Pendientes</p><p className="text-3xl font-black italic text-yellow-400">{stats.pendientes}</p></div>
        <div className="bg-black/40 border border-amber-500/30 rounded-2xl p-5 text-center"><p className="text-[9px] text-amber-300 uppercase font-black mb-1">Sin franela</p><p className="text-3xl font-black italic text-amber-300">{stats.sinFranela}</p></div>
      </div>
      <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
        <div className="flex justify-between items-center mb-3"><p className="text-[10px] text-gray-400 font-black uppercase">Progreso de Entrega</p><p className="text-lg font-black italic text-white">{pct}%</p></div>
        <div className="h-3 bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-cyan-500 to-green-400 rounded-full transition-all duration-700" style={{ width: `${pct}%` }} /></div>
      </div>
      <div className="bg-black/40 border border-amber-500/20 rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-amber-500/10 text-amber-400 font-black text-xs px-4 py-2 rounded-bl-2xl border-b border-l border-amber-500/20">CHEQUEO · {scope.name.toUpperCase()}</div>
        <h3 className="text-xl font-black text-white uppercase italic tracking-widest flex items-center gap-3 mb-8"><Gift className="text-amber-400" /> Entrega de Kit</h3>
        {statusMsg && <div className={`p-4 mb-6 rounded-xl border font-mono text-xs uppercase font-bold tracking-wider ${statusMsg.type === 'success' ? 'bg-green-500/10 border-green-500/30 text-green-400' : statusMsg.type === 'error' ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-amber-500/10 border-amber-500/30 text-amber-400'}`}>{statusMsg.text}</div>}
        <form onSubmit={searchRunner} className="flex gap-4 mb-6">
          <div className="flex-1">
            <label className="text-[10px] text-amber-400 font-black uppercase mb-2 block">Número de Dorsal</label>
            <input ref={bibRef} type="number" value={bibInput} onChange={e => setBibInput(e.target.value)}
              className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-5 py-4 text-2xl font-black text-white outline-none focus:border-amber-500/50" placeholder="0001" autoFocus />
          </div>
          <div className="flex items-end">
            <button type="submit" disabled={!bibInput.trim() || isLoading}
              className="h-[64px] px-8 flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black uppercase tracking-[0.2em] disabled:opacity-50">
              {isLoading ? <RefreshCw className="animate-spin" size={18} /> : <Search size={18} />} Buscar
            </button>
          </div>
        </form>
        {activeRunner && (
          <div className="border-t border-white/10 pt-6 space-y-4 animate-in slide-in-from-bottom-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 bg-white/[0.02] border border-white/5 p-5 rounded-xl">
                <p className="text-[9px] text-gray-500 uppercase font-black mb-2">Atleta</p>
                <p className="text-2xl font-black text-white uppercase">{activeRunner.nombre} {activeRunner.apellido}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs text-cyan-400 font-mono">V-{activeRunner.cedula}</span>
                  <span className="text-[8px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-black uppercase">{activeRunner.categoria || 'SIN CAT'}</span>
                  {activeRunner.pago_verificado && <span className="text-[8px] bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded font-black uppercase flex items-center gap-1"><ShieldCheck size={10} /> PAGO OK</span>}
                </div>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-5 rounded-xl flex flex-col items-center justify-center">
                <p className="text-[9px] text-gray-500 uppercase font-black mb-1">Franela</p>
                {hasNoShirt(activeRunner) ? (
                  <p className="text-xl font-black italic text-amber-300 text-center">NO INCLUYE</p>
                ) : (
                  <p className="text-4xl font-black italic text-amber-400">{activeRunner.talla_camiseta || 'N/A'}</p>
                )}
              </div>
            </div>
            {hasNoShirt(activeRunner) && (
              <div role="alert" className="rounded-xl border-2 border-amber-400/50 bg-amber-500/10 p-5 text-amber-200">
                <div className="flex items-center gap-2 text-sm font-black uppercase tracking-wider">
                  <AlertTriangle size={18} /> PROMOCIÓN — SIN FRANELA
                </div>
                <p className="mt-2 text-xs font-bold uppercase leading-relaxed">Esta inscripción no incluye camiseta. Entregar el resto del kit sin franela.</p>
              </div>
            )}
            <div className="flex gap-3">
              {!activeRunner.kit_entregado ? (
                <button onClick={confirmarEntrega} disabled={isLoading}
                  className="flex-1 py-4 rounded-xl bg-green-500 hover:bg-green-400 text-black font-black uppercase text-sm tracking-widest disabled:opacity-50 flex items-center justify-center gap-3">
                  {isLoading ? <RefreshCw size={18} className="animate-spin" /> : <CheckCircle size={18} />} Confirmar Entrega
                </button>
              ) : (
                <>
                  <div className="flex-1 py-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 font-black uppercase text-sm flex items-center justify-center gap-3">
                    <CheckCircle size={18} /> Ya Entregado
                  </div>
                  <button onClick={deshacerEntrega} disabled={isLoading}
                    className="px-6 py-4 rounded-xl bg-white/5 hover:bg-red-500/10 text-red-400 border border-red-500/20 font-black uppercase text-xs">
                    Revertir
                  </button>
                </>
              )}
              <button onClick={() => { setActiveRunner(null); setBibInput(''); setStatusMsg(null); }}
                className="px-6 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 font-black uppercase text-xs">
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ────────────────────────────────────────────────────────────── */
/* TASA CONFIG — [V4.3] Config por carrera (per-race, no global)  */
/*                                                                */
/* [V4.3-FIX] Bug: el UPDATE escribía siempre sobre id=1 (global) */
/*   cuando la carrera no tenía fila propia, haciendo que las dos */
/*   carreras activas compartieran tasa/costos.                   */
/*   Ahora: si no existe fila para scope.raceId, se SIEMBRA una   */
/*   fila propia (INSERT) copiando la global como base, y todos   */
/*   los UPDATE quedan vinculados a esa fila (configRowId propio).*/
/*   La global (id=1) solo se toca en modo legacy.                */
/*                                                                */
/* [V4.4-2] costo_5k_usd: solo se siembra, muestra y persiste en  */
/*   scope LED. El resto de carreras envía el mismo payload V4.3. */
/* ────────────────────────────────────────────────────────────── */

const TasaConfig = ({ scope }: { scope: RaceScope }) => {
  const [tasaActual, setTasaActual]         = useState<number | null>(null);
  const [nuevaTasa, setNuevaTasa]           = useState('');
  const [costoUSDActual, setCostoUSDActual] = useState<number | null>(null);
  const [nuevoCostoUSD, setNuevoCostoUSD]   = useState('');
  const [costo4kActual, setCosto4kActual]   = useState<number | null>(null);
  const [nuevoCosto4k, setNuevoCosto4k]     = useState('');
  const [costo5kActual, setCosto5kActual]   = useState<number | null>(null); // [V4.4-2]
  const [nuevoCosto5k, setNuevoCosto5k]     = useState('20');                // [V4.4-2]
  const [ultimaAct, setUltimaAct]           = useState<string | null>(null);
  const [isLoading, setIsLoading]           = useState(true);
  const [isSaving, setIsSaving]             = useState(false);
  const [successMsg, setSuccessMsg]         = useState(false);
  const [configRowId, setConfigRowId]       = useState<number | null>(null);
  /* [V4.3] true = fila propia de la carrera; false = global (legacy) */
  const [isRaceScoped, setIsRaceScoped]     = useState(false);

  /* [V4.4-2] LED Coro → 10K + 5K caminata (sin 4K) */
  const isLed = isLedScope(scope);

  /**
   * [V4.3] Carga config con estrategia scope-aware:
   *   1. Legacy → usa global (id=1).
   *   2. Con raceId → busca fila propia; si no existe, SIEMBRA una
   *      copiando los valores de la global como base y la vincula
   *      a scope.raceId. A partir de ahí configRowId apunta a la
   *      fila propia y el UPDATE nunca toca la global.
   */
  const fetchConfig = useCallback(async () => {
    setIsLoading(true);
    try {
      // ── Global de referencia (base para sembrar y fallback legacy) ──
      const { data: globalCfg } = await supabase
        .from('system_config')
        .select('*')
        .eq('id', 1)
        .single();

      let data: any = null;
      let scoped   = false;

      if (!scope.legacy && scope.raceId) {
        // ── 1. ¿Existe fila propia para esta carrera? ──
        const { data: raceCfg } = await supabase
          .from('system_config')
          .select('*')
          .eq('race_id', scope.raceId)
          .maybeSingle();

        if (raceCfg) {
          data   = raceCfg;
          scoped = true;
        } else {
          // ── 2. No existe → SIEMBRA fila propia desde la global ──
          const seed = {
            race_id:              scope.raceId,
            tasa_bcv:             globalCfg?.tasa_bcv     ?? 0,
            costo_usd:            globalCfg?.costo_usd    ?? 40,
            costo_4k_usd:         globalCfg?.costo_4k_usd ?? 20,
            // [V4.4-2] 5K solo se siembra explícitamente en LED
            ...(isLed ? { costo_5k_usd: globalCfg?.costo_5k_usd ?? 20 } : {}),
            ultima_actualizacion: new Date().toISOString(),
          };
          const { data: inserted, error: insErr } = await supabase
            .from('system_config')
            .insert(seed)
            .select('*')
            .single();

          if (insErr) {
            // Colisión concurrente (dos admins abriendo a la vez):
            // re-lee la fila que ganó el INSERT.
            console.warn('[MIA-TASA] Insert scoped falló, re-leyendo:', insErr.message);
            const { data: retry } = await supabase
              .from('system_config')
              .select('*')
              .eq('race_id', scope.raceId)
              .maybeSingle();
            data   = retry ?? globalCfg;
            scoped = !!retry;
          } else {
            data   = inserted;
            scoped = true;
          }
        }
      } else {
        // ── Legacy → global compartida ──
        data   = globalCfg;
        scoped = false;
      }

      if (data) {
        setConfigRowId(data.id);
        setIsRaceScoped(scoped);
        setTasaActual(data.tasa_bcv);
        setNuevaTasa(String(data.tasa_bcv));
        setCostoUSDActual(data.costo_usd || 40);
        setNuevoCostoUSD(String(data.costo_usd || 40));
        setCosto4kActual(data.costo_4k_usd || 20);
        setNuevoCosto4k(String(data.costo_4k_usd || 20));
        // [V4.4-2] null si la columna aún no existe (migración pendiente)
        setCosto5kActual(data.costo_5k_usd ?? null);
        setNuevoCosto5k(data.costo_5k_usd != null ? String(data.costo_5k_usd) : '20');
        setUltimaAct(new Date(data.ultima_actualizacion).toLocaleString('es-VE'));
      }
    } catch (err) { console.error('[MIA-TASA]', err); }
    finally { setIsLoading(false); }
  }, [scope.raceId, scope.legacy, isLed]); // [V4.4-2] isLed en deps

  useEffect(() => { fetchConfig(); }, [fetchConfig]);

  /**
   * [V4.3] Guarda SIEMPRE sobre configRowId, que ya está garantizado
   * como fila propia de la carrera (salvo legacy). Se agrega guardia
   * defensiva: si scope no es legacy pero la fila sigue siendo la
   * global (id=1), se aborta para no contaminar la tasa compartida.
   * [V4.4-2] En LED se persiste también costo_5k_usd (validado > 0).
   */
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (configRowId === null) throw new Error('Fila config no localizada');

      // [V4.3] Guardia anti-contaminación de la global
      if (!scope.legacy && scope.raceId && !isRaceScoped) {
        throw new Error(
          'La config aún no está vinculada a esta carrera. Recarga el módulo antes de guardar.'
        );
      }

      // [V4.4-2] Validación del costo 5K antes de escribir
      let costo5kParsed: number | null = null;
      if (isLed) {
        costo5kParsed = parseFloat(nuevoCosto5k.replace(',', '.'));
        if (!Number.isFinite(costo5kParsed) || costo5kParsed <= 0) {
          throw new Error('Costo 5K Caminata inválido. Debe ser un número mayor a 0.');
        }
      }

      const payload = {
        tasa_bcv:              parseFloat(nuevaTasa.replace(',', '.')),
        costo_usd:             parseFloat(nuevoCostoUSD.replace(',', '.')),
        costo_4k_usd:          parseFloat(nuevoCosto4k.replace(',', '.')),
        ...(isLed ? { costo_5k_usd: costo5kParsed } : {}), // [V4.4-2]
        ultima_actualizacion:  new Date().toISOString(),
      };

      const { error } = await supabase
        .from('system_config')
        .update(payload)
        .eq('id', configRowId);
      if (error) throw error;

      await fetchConfig();
      setSuccessMsg(true);
      setTimeout(() => setSuccessMsg(false), 3000);
    } catch (err: any) { alert(err.message); }
    finally { setIsSaving(false); }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      <div className="bg-black/40 border border-cyan-500/20 rounded-2xl p-8">
        <h4 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
          <Settings size={18} className="text-cyan-400" /> Parámetros Financieros
          <span className="text-[8px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-black uppercase ml-2">{scope.name}</span>
          {/* [V4.3] Indicador de scope de la config */}
          {!scope.legacy && (
            <span
              className={`text-[8px] px-2 py-0.5 rounded font-black uppercase border ${
                isRaceScoped
                  ? 'bg-green-500/10 text-green-400 border-green-500/20'
                  : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
              }`}
              title={isRaceScoped ? 'Tasa exclusiva de esta carrera' : 'Sincronizando fila propia...'}
            >
              {isRaceScoped ? 'PER-RACE' : 'GLOBAL'}
            </span>
          )}
        </h4>
        <form onSubmit={handleUpdate} className="space-y-5">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="text-[10px] text-cyan-400 font-black uppercase tracking-widest mb-2 block">Tasa BCV</label>
              <input type="text" value={nuevaTasa} onChange={e => setNuevaTasa(e.target.value)}
                className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-5 py-4 text-white outline-none focus:border-cyan-500/50" />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest mb-2 block items-center gap-1.5" style={{ color: '#00d4c8' }}>🏃 Inscripción 10K USD</label>
              <input type="text" value={nuevoCostoUSD} onChange={e => setNuevoCostoUSD(e.target.value)}
                className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-5 py-4 text-white outline-none focus:border-cyan-500/50" />
            </div>
            {/* [V4.4-2] 4K oculto en LED (esa carrera no tiene 4K) */}
            {!isLed && (
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest mb-2 block items-center gap-1.5" style={{ color: '#fbbf24' }}>🚶 Inscripción 4K Caminata USD</label>
                <input type="text" value={nuevoCosto4k} onChange={e => setNuevoCosto4k(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-5 py-4 text-white outline-none focus:border-yellow-500/50" />
              </div>
            )}
            {/* [V4.4-2] 5K Caminata — solo LED */}
            {isLed && (
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest mb-2 block items-center gap-1.5" style={{ color: COLOR_5K }}>🚶 Inscripción 5K Caminata USD</label>
                <input type="text" value={nuevoCosto5k} onChange={e => setNuevoCosto5k(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-5 py-4 text-white outline-none focus:border-violet-500/50" />
              </div>
            )}
          </div>
          <button type="submit" disabled={isSaving || isLoading}
            className="w-full flex items-center justify-center gap-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-4 text-xs font-black uppercase tracking-[0.2em] transition-all">
            {isSaving ? <RefreshCw className="animate-spin h-5 w-5" /> : <Save className="h-5 w-5" />}
            {isSaving ? 'ACTUALIZANDO...' : 'SINCRONIZAR'}
          </button>
          {successMsg && (
            <div className="flex items-center justify-center gap-2 text-green-400 animate-pulse">
              <CheckCircle size={16} /><span className="text-[10px] uppercase font-bold">Sincronización Exitosa</span>
            </div>
          )}
        </form>
      </div>
      <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-2xl p-8 flex flex-col justify-center">
        {isLoading ? <div className="flex justify-center"><Activity size={48} className="animate-pulse text-cyan-500" /></div> : (
          <div className="space-y-5">
            <div className="flex justify-around items-center">
              <div><p className="text-[8px] text-gray-500 uppercase">Tasa BCV</p><div className="text-3xl font-black italic text-white">{tasaActual?.toFixed(2)}</div></div>
              <div className="h-12 w-[1px] bg-white/10" />
              <div className="flex flex-col gap-2">
                <div><p className="text-[8px] uppercase" style={{ color: 'rgba(0,212,200,0.6)' }}>🏃 10K</p><div className="text-2xl font-black italic" style={{ color: '#00d4c8' }}>${costoUSDActual}</div></div>
                {!isLed && (
                  <div><p className="text-[8px] uppercase" style={{ color: 'rgba(251,191,36,0.6)' }}>🚶 4K</p><div className="text-2xl font-black italic" style={{ color: '#fbbf24' }}>${costo4kActual}</div></div>
                )}
                {/* [V4.4-2] 5K Caminata — solo LED */}
                {isLed && (
                  <div><p className="text-[8px] uppercase" style={{ color: 'rgba(167,139,250,0.6)' }}>🚶 5K</p><div className="text-2xl font-black italic" style={{ color: COLOR_5K }}>{costo5kActual != null ? `$${costo5kActual}` : '— (migración pendiente)'}</div></div>
                )}
              </div>
            </div>
            <div className="text-[10px] text-cyan-400 font-mono text-center">{ultimaAct}</div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ────────────────────────────────────────────────────────────── */
/* ATLETAS LIST — V4.2 (+ [V4.4-3] 5K)                            */
/* ────────────────────────────────────────────────────────────── */

type ModalidadTab = 'todos' | '10K' | '4K' | '5K' | '3K'; // V4.5: 3K en tabla separada

/**
 * WE CAN MOVE: PDF independiente (sin columnas de pago, kit o dorsal).
 * Solo exporta registros ya leídos bajo autorización de administrador.
 */
const generateWeCanMovePDF = (inscritos: WeCanMoveRegistration[], raceName: string) => {
  if (inscritos.length === 0) {
    alert('No hay inscritos 3K para exportar con el filtro actual.');
    return;
  }
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const width = doc.internal.pageSize.getWidth();
  doc.setFillColor(10, 10, 15);
  doc.rect(0, 0, width, 47, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text('RAYOCERO  /  WE CAN MOVE', 14, 17);
  doc.setFontSize(11);
  doc.setTextColor(196, 181, 253);
  doc.text('CAMINATA 3K CON MASCOTAS · INSCRITOS', 14, 26);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(200, 200, 210);
  doc.text(raceName.substring(0, 80), 14, 34);
  doc.text(`21/11/2026 · 5:00 PM · Ciudad Deportiva Universitaria · ${inscritos.length} inscripciones`, 14, 40);
  autoTable(doc, {
    startY: 53,
    head: [['#', 'Participante', 'Cédula', 'Teléfono', 'Mascota', 'Especie', 'Raza / Detalle', 'Registro']],
    body: inscritos.map((a, idx) => [
      String(idx + 1),
      `${a.nombre} ${a.apellido}`,
      a.cedula,
      a.telefono,
      a.nombre_mascota,
      a.tipo_mascota,
      a.raza_mascota || 'Sin especificar',
      new Date(a.created_at).toLocaleDateString('es-VE'),
    ]),
    theme: 'grid',
    styles: { fontSize: 8, cellPadding: 3, overflow: 'linebreak' },
    headStyles: { fillColor: [109, 40, 217], textColor: [255, 255, 255], fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [248, 245, 255] },
  });
  const totalPages = (doc.internal as any).getNumberOfPages?.() ?? 1;
  for (let page = 1; page <= totalPages; page++) {
    doc.setPage(page);
    doc.setFontSize(7);
    doc.setTextColor(100, 100, 110);
    doc.text(`WE CAN MOVE · Uso administrativo · Valkyron Group · ${page}/${totalPages}`, width / 2, 205, { align: 'center' });
  }
  doc.save(`RAYOCERO_WE_CAN_MOVE_3K_INSCRITOS_${Date.now()}.pdf`);
};

const AtletasList = ({ scope, onUpdateCount }: { scope: RaceScope; onUpdateCount?: (n: number, verified: boolean) => void }) => {
  const [editing, setEditing] = useState<string | null>(null);
  const [editNotice, setEditNotice] = useState('');
  const [checking, setChecking] = useState<string | null>(null);
  const [editFailure, setEditFailure] = useState<{id: string; message: string} | null>(null);
  const requestEdit = async (id: string) => {
    setChecking(id);
    setEditNotice('');
    setEditFailure(null);
    try {
      const { data, error } = await supabase.rpc('rc_can_edit_runner');
      if (error) throw new Error(error.message);
      if (data !== true) throw new Error('La cuenta de esta sesión no tiene permiso de edición.');
      setEditing(id);
    } catch (cause) {
      setEditFailure({ id, message: cause instanceof Error ? cause.message : 'No se pudo verificar el permiso. Vuelve a pulsar Editar.' });
    } finally {
      setChecking(null);
    }
  };
  const [atletas, setAtletas]               = useState<Runner[]>([]);
  const [atletasError, setAtletasError]      = useState<string | null>(null);
  const [atletasSchemaWarning, setAtletasSchemaWarning] = useState<string | null>(null);
  const atletasRequestSeq = useRef(0);
  const [loading, setLoading]               = useState(true);
  const [searchTerm, setSearchTerm]         = useState('');
  const [filtroPago, setFiltroPago]         = useState<'todos' | 'cashea' | 'pago_movil'>('todos');
  const [modalidadTab, setModalidadTab]     = useState<ModalidadTab>('todos');
  const [selectedAtleta, setSelectedAtleta] = useState<Runner | null>(null);
  const [comprobanteUrl, setComprobanteUrl] = useState<string | null>(null);
  const [imgLoading, setImgLoading]         = useState(false);
  const [statusMsg, setStatusMsg]           = useState('');
  const [isAdminInscripcion, setIsAdminInscripcion] = useState(false); // [V4.2-1]
  const [athleteToDelete, setAthleteToDelete] = useState<Runner | null>(null);
  const [isDeleting, setIsDeleting]         = useState(false);
  const [isTogglingPayment, setIsTogglingPayment] = useState<string | null>(null);
  const [isTogglingKit, setIsTogglingKit]   = useState<string | null>(null);
  const [showPDFModal, setShowPDFModal]     = useState(false);
  // [V4.5] Tabla distinta: los 3K no son runners ni tienen dorsal o cobro.
  const [weCanMove, setWeCanMove]           = useState<WeCanMoveRegistration[]>([]);
  const [weCanMoveLoading, setWeCanMoveLoading] = useState(false);
  const [weCanMoveError, setWeCanMoveError] = useState<string | null>(null);
  const [selected3K, setSelected3K]         = useState<WeCanMoveRegistration | null>(null);
  const weCanMoveSeq = useRef(0);
  const [access3K, setAccess3K] = useState<Access3KState>('checking');
  const [session3K, setSession3K] = useState<{ email: string; userId: string } | null>(null);
  const [adminEmail3K, setAdminEmail3K] = useState('');
  const [adminPassword3K, setAdminPassword3K] = useState('');
  const [signIn3KBusy, setSignIn3KBusy] = useState(false);
  const [signIn3KError, setSignIn3KError] = useState<string | null>(null);

  const isLed = isLedScope(scope); // [V4.5] contempla nombre real sin LED

  const fetchAtletas = useCallback(async () => {
    const req = ++atletasRequestSeq.current;
    setLoading(true);
    setAtletasError(null);
    setAtletasSchemaWarning(null);
    setAtletas([]);

    // Se preservan TODOS los inscritos del evento y su orden estable.
    // La primera consulta usa la proyección de campos administrativos actual; si PostgREST confirma
    // una columna opcional inexistente, se elimina SOLO esa columna y se reintenta.
    let columns = runnerAdminProjectionCache?.slice() ?? RUNNER_ADMIN_FIELDS.split(',');
    const missingColumns: string[] = [];
    try {
      for (let attempt = 0; attempt <= RUNNER_ADMIN_FIELDS.split(',').length; attempt += 1) {
        const all: Runner[] = [];
        let missing: string | null = null;

        for (let offset = 0; ; offset += RUNNERS_PAGE_SIZE) {
          let q = supabase.from('runners')
            .select(columns.join(','))
            .order('created_at', { ascending: false })
            .order('id', { ascending: false })
            .range(offset, offset + RUNNERS_PAGE_SIZE - 1);
          q = applyScopeFilter(q, scope);
          const { data, error } = await q;
          if (req !== atletasRequestSeq.current) return;

          if (error) {
            missing = missingRunnerOptionalColumn(error, columns);
            if (!missing) throw new Error(describeRunnerSelectError(error));
            break; // se reinicia la paginación completa con la nueva proyección
          }
          if (!Array.isArray(data)) {
            throw new Error('Supabase no devolvió una lista válida de corredores.');
          }
          // Se validan campos mínimos; Supabase devuelve filas sin gps_track.
          const batch = data as unknown as Runner[];
          if (batch.some((r) => !r || typeof r.id !== 'string' ||
            typeof r.nombre !== 'string' || typeof r.apellido !== 'string' ||
            typeof r.cedula !== 'string')) {
            throw new Error('La respuesta de runners no contiene los campos obligatorios.');
          }
          all.push(...batch);
          if (batch.length < RUNNERS_PAGE_SIZE) break;
        }

        if (missing) {
          columns = columns.filter((field) => field !== missing);
          missingColumns.push(missing);
          console.warn('[RAYOCERO] Columna opcional no encontrada en runners:', missing);
          continue;
        }

        runnerAdminProjectionCache = columns.slice();
        if (req === atletasRequestSeq.current) {
          setAtletas(all);
          if (missingColumns.length) {
            setAtletasSchemaWarning(
              `Tu tabla runners no tiene los campos opcionales ${missingColumns.join(', ')}. ` +
              'El listado se recuperó sin descargar gps_track. Revisa las migraciones si necesitas esos datos.'
            );
          }
        }
        return;
      }
      throw new Error('No se pudo obtener una proyección válida de runners. Verifica el esquema de la tabla.');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('[RAYOCERO] Error cargando inscritos:', message);
      if (req === atletasRequestSeq.current) setAtletasError(message);
    } finally {
      if (req === atletasRequestSeq.current) setLoading(false);
    }
  }, [scope.raceId, scope.legacy]);

  useEffect(() => {
    void fetchAtletas();
    return () => { atletasRequestSeq.current += 1; };
  }, [fetchAtletas]);

  // V4.6: Supabase RLS devuelve [] cuando no permite SELECT. Nunca mostrar
  // cero inscritos hasta verificar la identidad y la pertenencia administrativa.
  const fetchWeCanMove = useCallback(async () => {
    const req = ++weCanMoveSeq.current;
    if (!isLed || !scope.raceId || scope.legacy) {
      setWeCanMove([]);
      setWeCanMoveError(null);
      setWeCanMoveLoading(false);
      setSession3K(null);
      setAccess3K('signed-out');
      return;
    }
    setWeCanMoveLoading(true);
    setAccess3K('checking');
    setWeCanMoveError(null);
    setWeCanMove([]);
    try {
      // getUser valida al usuario ante Supabase Auth. A diferencia de comprobar
      // solo un token local, también obtiene la identidad efectiva de la sesión.
      const { data: userData, error: userErr } = await supabase.auth.getUser();
      if (req !== weCanMoveSeq.current) return;
      if (userErr && !/auth session missing/i.test(userErr.message)) {
        // Una sesión inválida/caducada se trata como cuenta no autenticada.
        if (!/invalid|expired|session|jwt/i.test(userErr.message)) throw userErr;
      }
      const user = userData?.user;
      if (!user) {
        setSession3K(null);
        setAccess3K('signed-out');
        return;
      }
      setSession3K({ email: user.email || 'Cuenta sin correo', userId: user.id });

      const { data: isAdmin, error: authzErr } = await (supabase as any).rpc('rayocero_is_3k_admin');
      if (req !== weCanMoveSeq.current) return;
      if (authzErr) throw new Error(`Error validando permiso WE CAN MOVE: ${authzErr.message}`);
      if (isAdmin !== true) {
        setAccess3K('unauthorized');
        return;
      }

      const pageSize = 500;
      const all: WeCanMoveRegistration[] = [];
      for (let offset = 0; ; offset += pageSize) {
        const { data, error } = await (supabase as any)
          .from('we_can_move_registrations')
          .select('id,race_id,modalidad,evento,nombre,apellido,cedula,email,telefono,fecha_nacimiento,genero,movilidad_reducida,contacto_emergencia,telefono_emergencia,nombre_mascota,tipo_mascota,raza_mascota,estado,created_at,kit_entregado')
          .eq('race_id', scope.raceId)
          .order('created_at', { ascending: false })
          .range(offset, offset + pageSize - 1);
        if (error) throw error;
        if (req !== weCanMoveSeq.current) return;
        const batch = (data || []) as WeCanMoveRegistration[];
        all.push(...batch);
        if (batch.length < pageSize) break;
      }
      if (req === weCanMoveSeq.current) {
        setWeCanMove(all);
        setAccess3K('authorized');
      }
    } catch (err: any) {
      console.error('[RAYOCERO-3K] Error de lectura:', err);
      if (req === weCanMoveSeq.current) {
        setWeCanMove([]);
        setAccess3K('error');
        setWeCanMoveError(err?.message || 'No fue posible consultar inscritos WE CAN MOVE.');
      }
    } finally {
      if (req === weCanMoveSeq.current) setWeCanMoveLoading(false);
    }
  }, [scope.raceId, scope.legacy, isLed]);

  // La contraseña existe solo durante el envío del formulario. Supabase Auth
  // administra los tokens. Nunca se registra en logs o en localStorage propio.
  const handleSignIn3K = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (signIn3KBusy) return;
    const email = adminEmail3K.trim().toLowerCase();
    if (!email || !adminPassword3K) {
      setSignIn3KError('Indica el correo y la contraseña de Supabase Auth.');
      return;
    }
    setSignIn3KBusy(true);
    setSignIn3KError(null);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: adminPassword3K,
      });
      if (error) throw error;
      setAdminPassword3K('');
      await fetchWeCanMove();
    } catch (err: any) {
      setAdminPassword3K('');
      setSignIn3KError(err?.message || 'No se pudo iniciar sesión en Supabase Auth.');
    } finally {
      setSignIn3KBusy(false);
    }
  };

  useEffect(() => {
    void fetchWeCanMove();
    return () => { weCanMoveSeq.current += 1; };
  }, [fetchWeCanMove]);

  useEffect(() => {
    if (onUpdateCount) onUpdateCount(
      atletas.length + (isLed ? weCanMove.length : 0),
      !loading && !atletasError &&
        (!isLed || (access3K === 'authorized' && !weCanMoveError && !weCanMoveLoading)),
    );
  }, [atletas.length, weCanMove.length, loading, atletasError, isLed, access3K, weCanMoveError, weCanMoveLoading, onUpdateCount]);

  // Cambiar la carrera nunca conserva pestaña, selección ni búsqueda de otra.
  useEffect(() => {
    setModalidadTab('todos');
    setSelected3K(null);
    setSearchTerm('');
    setFiltroPago('todos');
  }, [scope.raceId, scope.legacy]);

  const togglePago = async (id: string, current?: boolean) => {
    const nv = !current;
    const a = atletas.find(r => r.id === id);
    if (nv && a && esPagoCashea(a)) {
      if (!a.comprobante_url && !a.comprobante_path) {
        window.alert('No hay captura de la primera cuota asociada a esta inscripción Cashea. No se puede aprobar desde esta pantalla.');
        return;
      }
      // No asumir cobro por la imagen. Revisión presencial en portal de Cashea.
      const ok = window.confirm(
        `¿Verificaste en la cuenta/comercio Cashea que el pago inicial de ${a.nombre} ${a.apellido} fue aprobado y corresponde a esta inscripción?\n\n` +
        `Titular de Cashea: ${a.banco_origen?.trim() || 'No registrado'}\n\n` +
        'La captura por sí sola NO confirma el pago.' 
      );
      if (!ok) return;
    }
    setIsTogglingPayment(id);
    try {
      const { error } = await supabase.from('runners').update({ pago_verificado: nv }).eq('id', id);
      if (error) throw error;
      setAtletas(prev => prev.map(a => a.id === id ? { ...a, pago_verificado: nv } : a));
      if (selectedAtleta?.id === id) setSelectedAtleta(prev => prev ? { ...prev, pago_verificado: nv } : null);
    } catch (err: any) { alert(err.message); }
    finally { setIsTogglingPayment(null); }
  };

  const [kit3KBusy, setKit3KBusy] = useState<string | null>(null);
  const kit3KLock = useRef(false);
  const marcarKit3K = async (a: WeCanMoveRegistration) => {
    if (kit3KLock.current || access3K !== 'authorized' || a.race_id !== scope.raceId) return;
    kit3KLock.current = true;
    setKit3KBusy(a.id);
    try {
      const { data, error } = await (supabase as any).rpc('rc_marcar_kit_3k', {
        p_id: a.id, p_race_id: a.race_id, p_entregado: !a.kit_entregado,
      });
      if (error) throw new Error(error.message);
      if (typeof data !== 'boolean') throw new Error('Supabase no confirmó la entrega.');
      setWeCanMove(rows => rows.map(row => row.id === a.id ? { ...row, kit_entregado: data } : row));
      setSelected3K(row => row?.id === a.id ? { ...row, kit_entregado: data } : row);
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'No se pudo guardar el chequeo del kit.');
    } finally {
      kit3KLock.current = false;
      setKit3KBusy(null);
    }
  };

  const toggleKit = async (id: string, current?: boolean) => {
    setIsTogglingKit(id);
    const nv = !current;
    try {
      const { error } = await supabase.from('runners').update({ kit_entregado: nv }).eq('id', id);
      if (error) throw error;
      setAtletas(prev => prev.map(a => a.id === id ? { ...a, kit_entregado: nv } : a));
      if (selectedAtleta?.id === id) setSelectedAtleta(prev => prev ? { ...prev, kit_entregado: nv } : null);
    } catch (err: any) { alert(err.message); }
    finally { setIsTogglingKit(null); }
  };

  const handleDelete = async () => {
    if (!athleteToDelete || isDeleting) return;
    setIsDeleting(true);
    const { id: tid, cedula: tc, bib_number: tb } = athleteToDelete;
    try {
      await Promise.all([
        supabase.from('race_results').delete().eq('cedula_runner', tc),
        supabase.from('race_results').delete().eq('runner_cedula', tc),
        supabase.from('race_results').delete().eq('runner_id', tid),
        tb ? supabase.from('race_results').delete().eq('bib_number', tb) : Promise.resolve(),
      ]);
      await Promise.all([
        supabase.from('teams').update({ runner_m1_id: null }).eq('runner_m1_id', tid),
        supabase.from('teams').update({ runner_m2_id: null }).eq('runner_m2_id', tid),
        supabase.from('teams').update({ runner_f1_id: null }).eq('runner_f1_id', tid),
        supabase.from('teams').update({ runner_f2_id: null }).eq('runner_f2_id', tid),
      ]);
      const { error } = await supabase.from('runners').delete().eq('id', tid);
      if (error) throw error;
      setAtletas(prev => prev.filter(a => a.id !== tid));
      setAthleteToDelete(null);
    } catch (err: any) { alert(err.message); }
    finally { setIsDeleting(false); }
  };

  /* [V4.2-3] inspectComprobante — pasa scope y teléfono. Sin storedPath */
  const inspectComprobante = async (a: Runner) => {
    setSelectedAtleta(a);
    setComprobanteUrl(null);
    setImgLoading(true);
    setIsAdminInscripcion(false);

    // [V4.2-1] Inscripción admin no tiene comprobante en storage
    if (a.referencia_pago === 'INSCRIPCION_ADMIN') {
      setIsAdminInscripcion(true);
      setStatusMsg('Inscripción directa admin — sin comprobante de pago en storage.');
      setImgLoading(false);
      return;
    }

    setStatusMsg('Cargando comprobante...');
    try {
      // Usar la URL exacta enviada por RegistrationForm, evitando confundir
      // capturas de la misma cédula entre distintos eventos.
      if (a.comprobante_url && /^https:\/\//i.test(a.comprobante_url)) {
        setComprobanteUrl(a.comprobante_url);
        setStatusMsg('');
        return;
      }
      const url = await getComprobantePublicUrl(
        a.cedula,
        a.referencia_pago,
        scope,
        a.telefono,
      );
      if (!url) {
        setStatusMsg(
          `No encontrado — V-${a.cedula}` +
          (a.referencia_pago ? ` / Ref: ${a.referencia_pago}` : '') +
          ` / Tel: ${a.telefono ?? '—'}` +
          ` / Carrera: ${scope.name}`
        );
      } else {
        setComprobanteUrl(url);
        setStatusMsg('');
      }
    } catch {
      setStatusMsg('Error de enlace con storage');
    } finally {
      setImgLoading(false);
    }
  };

  const count10k          = atletas.filter(a => a.modalidad === '10K').length;
  const count4k           = atletas.filter(a => a.modalidad === '4K').length;
  const count5k           = atletas.filter(a => a.modalidad === '5K').length; // [V4.4-3]
  const countSinModalidad = atletas.filter(a => !a.modalidad).length;
  const countMismatch     = atletas.filter(a => validateGenderCategoryConsistency(a) !== null).length;

  const filteredAtletas = useMemo(() => {
    let list = modalidadTab === '3K' ? [] : atletas;
    if (filtroPago === 'cashea') list = list.filter(esPagoCashea);
    else if (filtroPago === 'pago_movil') list = list.filter(a => !esPagoCashea(a));
    if (modalidadTab === '10K') list = list.filter(a => a.modalidad === '10K');
    else if (modalidadTab === '4K') list = list.filter(a => a.modalidad === '4K');
    else if (modalidadTab === '5K') list = list.filter(a => a.modalidad === '5K');
    if (searchTerm) list = list.filter(a =>
      `${a.nombre} ${a.apellido} ${a.cedula} ${a.categoria || ''} ${a.referencia_pago || ''} ${esPagoCashea(a) ? (a.banco_origen || '') : ''}`.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return list;
  }, [atletas, searchTerm, modalidadTab, filtroPago]);

  const filteredWeCanMove = useMemo(() => {
    if (!isLed || (modalidadTab !== 'todos' && modalidadTab !== '3K')) return [];
    const term = searchTerm.trim().toLowerCase();
    if (!term) return weCanMove;
    return weCanMove.filter(a => [
      a.nombre, a.apellido, a.cedula, a.email, a.telefono,
      a.nombre_mascota, a.tipo_mascota, a.raza_mascota,
    ].some(value => (value || '').toLowerCase().includes(term)));
  }, [weCanMove, searchTerm, modalidadTab, isLed]);

  const kitsEntregados = atletas.filter(a => a.kit_entregado).length;

  // Un conteo inaccesible NO es un cero verificado.
  const count3KVerified = !isLed || (access3K === 'authorized' && !weCanMoveError);
  const label3KCount = count3KVerified ? String(weCanMove.length) : '—';

  // [V4.5] TODAS agrupa inscritos de ambas tablas, sin mezclar sus estados.
  const modalidadTabs: [ModalidadTab, string, string][] = [
    ['todos', `TODOS (${count3KVerified ? atletas.length + (isLed ? weCanMove.length : 0) : `${atletas.length}+`})`, '#94a3b8'],
    ['10K',   `🏃 10K CARRERA (${count10k})`, '#00d4c8'],
    isLed
      ? ['5K', `🚶 5K CAMINATA (${count5k})`, COLOR_5K]
      : ['4K', `🚶 4K CAMINATA (${count4k})`, '#fbbf24'],
    ...(isLed ? [['3K', `🐾 3K MASCOTAS (${label3KCount})`, '#c4b5fd'] as [ModalidadTab, string, string]] : []),
  ];

  return (
    <div className="relative text-white">
      {editNotice && <p role="status" className="mb-3 text-cyan-300">{editNotice}</p>}
      {atletasSchemaWarning && !atletasError && (
        <div role="status" className="mb-4 p-3 rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-200 text-[11px]">
          {atletasSchemaWarning}
        </div>
      )}
      {atletasError && (
        <div role="alert" className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-200 text-xs">
          No se pudo cargar la lista completa de inscritos: {atletasError}
          <button type="button" className="ml-3 underline font-bold" onClick={() => void fetchAtletas()}>
            Reintentar
          </button>
        </div>
      )}
      <div className="rc-roster bg-black/40 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">

        {/* Tabs de modalidad */}
        <div className="border-b border-white/5">
          <div className="rc-tabs">
            {modalidadTabs.map(([val, lbl, color]) => (
              <button key={val} onClick={() => setModalidadTab(val)}
                className={`px-5 py-3 rounded-t-xl font-black uppercase text-[10px] tracking-widest transition-all border-b-2 ${modalidadTab === val ? 'bg-white/[0.04] border-current' : 'bg-transparent border-transparent text-gray-500 hover:text-gray-300'}`}
                style={{ color: modalidadTab === val ? color : '', borderColor: modalidadTab === val ? color : 'transparent' }}>
                {lbl}
              </button>
            ))}
            {countSinModalidad > 0 && (
              <div className="px-4 py-3 text-[9px] font-black uppercase tracking-widest text-amber-500/60 flex items-center gap-1.5 border-b-2 border-transparent">
                <AlertTriangle size={11} />{countSinModalidad} sin modalidad (solo en TODOS)
              </div>
            )}
            {countMismatch > 0 && (
              <div className="px-4 py-3 text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 border-b-2 border-transparent"
                style={{ color: 'rgba(239,68,68,0.7)', borderColor: 'transparent' }}>
                <ShieldAlert size={11} />{countMismatch} conflicto{countMismatch > 1 ? 's' : ''} género/cat
              </div>
            )}
          </div>
        </div>

        <div className="rc-tools border-b border-white/5">
          <div className="flex flex-wrap items-center gap-3">
            {modalidadTab !== '3K' && (
              <button onClick={() => setShowPDFModal(true)}
                className="px-4 py-2 rounded-lg bg-white/5 text-cyan-400 border border-cyan-400/20 hover:bg-cyan-400 hover:text-black flex items-center gap-2 text-[10px] uppercase font-black transition-all">
                <FileText size={14} /> {isLed ? 'PDF 10K / 5K' : 'Exportar PDF'}
              </button>
            )}
            {isLed && (
              <button onClick={() => generateWeCanMovePDF(filteredWeCanMove.length ? filteredWeCanMove : (modalidadTab === 'todos' || modalidadTab === '3K' ? [] : weCanMove), scope.name)}
                disabled={weCanMoveLoading || !!weCanMoveError || weCanMove.length === 0}
                className="px-4 py-2 rounded-lg bg-violet-500/10 text-violet-300 border border-violet-400/25 hover:bg-violet-500 hover:text-white flex items-center gap-2 text-[10px] uppercase font-black transition-all disabled:opacity-40">
                <FileText size={14} /> PDF 3K MASCOTAS
              </button>
            )}
            {modalidadTab !== '3K' && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <Gift size={14} className="text-amber-400" />
                <span className="text-[10px] font-black text-amber-400 uppercase">Kits: {kitsEntregados}/{atletas.length}</span>
              </div>
            )}
            {isLed && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-500/10 border border-violet-500/20">
                <span className="text-[10px] font-black text-violet-300 uppercase">🐾 3K confirmados: {label3KCount} · GRATIS</span>
              </div>
            )}
            {isLed && (
              <button onClick={() => void fetchWeCanMove()} disabled={weCanMoveLoading}
                className="p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 disabled:opacity-40" title="Actualizar inscritos WE CAN MOVE 3K">
                <RefreshCw size={15} className={weCanMoveLoading ? 'animate-spin' : ''} />
              </button>
            )}
          </div>
          {modalidadTab !== '3K' && (
            <label className="flex items-center gap-2 text-[10px] uppercase font-black text-gray-400">
              Pago
              <select aria-label="Filtrar forma de pago" value={filtroPago}
                onChange={e => setFiltroPago(e.target.value as 'todos' | 'cashea' | 'pago_movil')}
                className="bg-[#0d1117] border border-white/10 text-white text-[11px] rounded-lg px-3 py-2">
                <option value="todos">Todos</option>
                <option value="cashea">Cashea</option>
                <option value="pago_movil">Otros pagos</option>
              </select>
            </label>
          )}
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
            <input type="text" aria-label="Buscar inscripción" placeholder="Buscar inscripción…" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-[10px] uppercase font-bold outline-none focus:border-cyan-500/30" />
          </div>
        </div>

        {isLed && (access3K === 'signed-out' || access3K === 'unauthorized') && (
          <section className="mx-6 mt-5 p-5 bg-violet-500/[0.07] border border-violet-400/30 rounded-xl" aria-label="Acceso privado WE CAN MOVE 3K">
            <div className="flex items-center gap-2 text-violet-200 font-black uppercase text-xs mb-2">
              <ShieldCheck size={16} /> Acceso administrativo · WE CAN MOVE 3K
            </div>
            {access3K === 'signed-out' ? (
              <p className="text-xs text-gray-300 mb-3">
                El dashboard no ha iniciado una sesión de Supabase Auth. Inicia sesión para ver los inscritos gratuitos.
              </p>
            ) : (
              <div className="text-xs text-amber-200 mb-3 space-y-1">
                <p>La sesión actual ({session3K?.email || 'desconocida'}) no tiene autorización 3K.</p>
                <p className="text-[10px] text-gray-400 break-all">UID de la sesión: {session3K?.userId || 'no disponible'}</p>
                <p>Accede con tu correo administrativo autorizado o comprueba que este UID está incluido en rayocero_admin_members.</p>
              </div>
            )}
            <form className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-3 items-end" onSubmit={handleSignIn3K}>
              <label className="block min-w-0">
                <span className="text-[9px] uppercase font-black text-gray-400 block mb-1">Correo de Supabase Auth</span>
                <input type="email" autoComplete="username" required placeholder="Correo administrativo" value={adminEmail3K} onChange={e => setAdminEmail3K(e.target.value)}
                  className="w-full bg-black/50 border border-white/15 rounded-lg px-3 py-3 text-white text-xs outline-none focus:border-violet-400" />
              </label>
              <label className="block min-w-0">
                <span className="text-[9px] uppercase font-black text-gray-400 block mb-1">Contraseña</span>
                <input type="password" autoComplete="current-password" required value={adminPassword3K} onChange={e => setAdminPassword3K(e.target.value)}
                  className="w-full bg-black/50 border border-white/15 rounded-lg px-3 py-3 text-white text-xs outline-none focus:border-violet-400" />
              </label>
              <button type="submit" disabled={signIn3KBusy}
                className="px-4 py-3 rounded-lg bg-violet-500 text-white font-black uppercase text-[10px] hover:bg-violet-400 disabled:opacity-40 flex items-center justify-center gap-2">
                {signIn3KBusy ? <RefreshCw size={14} className="animate-spin" /> : <ShieldCheck size={14} />}
                {signIn3KBusy ? 'Validando...' : 'Ingresar 3K'}
              </button>
            </form>
            {signIn3KError && <p role="alert" className="mt-3 text-xs text-red-300 break-words">{signIn3KError}</p>}
            <p className="mt-3 text-[10px] text-gray-500">
              Utiliza la contraseña de la cuenta en Supabase → Authentication → Users; la del login interno de HQ puede ser distinta.
              No se modificarán los registros ni sus permisos públicos.
            </p>
          </section>
        )}
        {isLed && access3K === 'authorized' && session3K && (
          <div className="mx-6 mt-4 flex flex-wrap items-center gap-2 text-[10px] text-green-300">
            <ShieldCheck size={13} /> Acceso 3K verificado: {session3K.email}
          </div>
        )}
        {isLed && weCanMoveError && (
          <div role="alert" className="mx-6 mt-5 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-200">
            <div className="font-black uppercase flex items-center gap-2"><ShieldAlert size={14} /> No se pudo leer WE CAN MOVE 3K</div>
            <p className="mt-1 break-words">{weCanMoveError}</p>
            {session3K && <p className="mt-1 text-red-200/70 break-all">Sesión: {session3K.email} · UID: {session3K.userId}</p>}
            <p className="mt-1 text-red-200/70">Verifica la migración SQL, el proyecto Supabase y las políticas SELECT. No se interpreta el error como cero inscritos.</p>
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="rc-table">
            <thead>
              <tr className="bg-white/5">
                <th className="p-4 text-left text-[9px] uppercase text-gray-400">{modalidadTab === '3K' ? 'Participante / Mascota' : 'Atleta / Categoría'}</th>
                <th className="p-4 text-left text-[9px] uppercase text-gray-400">Modalidad</th>
                <th className="p-4 text-left text-[9px] uppercase text-gray-400">Comunicación</th>
                <th className="p-4 text-left text-[9px] uppercase text-gray-400">{modalidadTab === '3K' ? 'Mascota' : 'Talla / Mascota'}</th>
                <th className="p-4 text-left text-[9px] uppercase text-gray-400">{modalidadTab === '3K' ? 'Estado' : 'Dorsal & RFID / Estado'}</th>
                <th className="p-4 text-center text-[9px] uppercase text-gray-400">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading || (isLed && weCanMoveLoading) ? (
                <tr><td colSpan={6} className="p-20 text-center text-cyan-500 font-black animate-pulse uppercase">Cargando inscritos...</td></tr>
              ) : filteredAtletas.length === 0 && filteredWeCanMove.length === 0 ? (
                <tr><td colSpan={6} className="p-20 text-center text-gray-600 font-black uppercase text-[10px]">
                  {atletasError && modalidadTab !== '3K' ? 'No se pudo consultar la lista completa de atletas' :
                   (!count3KVerified && modalidadTab === '3K') ? 'Accede como administrador autorizado para consultar inscritos 3K'
                    : searchTerm ? 'Sin coincidencias'
                    : `Sin inscritos${modalidadTab !== 'todos' ? ` en ${modalidadTab}` : ''} para ${scope.name}`}
                </td></tr>
              ) : <>
              {filteredAtletas.map(a => (
                <tr key={a.id} className={`hover:bg-white/[0.02] transition-colors ${validateGenderCategoryConsistency(a) ? 'bg-red-500/[0.02]' : ''}`}>
                  <td className="p-4">
                    <div className="font-bold text-xs uppercase flex items-center gap-2 flex-wrap">
                      {a.nombre} {a.apellido}
                      {a.pago_verificado && <ShieldCheck size={12} className="text-green-500" />}
                      {a.kit_entregado && <Gift size={12} className="text-amber-400" />}
                      {a.repr_cedula && <span title="Menor con representante" style={{ fontSize: '0.65rem' }}>👨‍👧</span>}
                      {esPagoCashea(a) && (
                        <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded-full border border-[#FCD34D]/30 bg-[#FCD34D]/10 text-[#FCD34D]">
                          CASHEA {a.pago_verificado ? '✓ VALIDADO' : '· REVISAR INICIAL'}
                        </span>
                      )}
                      {/* [V4.2-1] Badge inscripción admin */}
                      {a.referencia_pago === 'INSCRIPCION_ADMIN' && (
                        <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded-full border"
                          style={{ background: 'rgba(99,102,241,0.12)', borderColor: 'rgba(99,102,241,0.35)', color: '#818cf8' }}>
                          ADMIN
                        </span>
                      )}
                      {hasNoShirt(a) && (
                        <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded-full border border-amber-400/50 bg-amber-500/10 text-amber-300">
                          SIN FRANELA
                        </span>
                      )}
                      <GenderMismatchBadge runner={a} />
                    </div>
                    {esPagoCashea(a) && a.banco_origen?.trim() && (
                      <div className="mt-1 text-[10px] text-[#FCD34D]">
                        Titular Cashea: <span className="font-semibold">{a.banco_origen}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[9px] text-gray-500 font-mono">V-{a.cedula}</span>
                      <span className="text-[8px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-black uppercase">{a.categoria || 'SIN CAT'}</span>
                      {a.referencia_pago === 'NINO_GRATIS' && <span className="text-[8px] bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded font-black uppercase">GRATIS</span>}
                    </div>
                  </td>
                  <td data-label="Modalidad" className="p-4">
                    {a.modalidad === '10K' && (
                      <span className="text-[9px] font-black uppercase px-2.5 py-1 rounded-full border"
                        style={{ background: 'rgba(0,212,200,0.07)', borderColor: 'rgba(0,212,200,0.2)', color: '#00d4c8' }}>🏃 10K</span>
                    )}
                    {a.modalidad === '4K' && (
                      <span className="text-[9px] font-black uppercase px-2.5 py-1 rounded-full border"
                        style={{ background: 'rgba(251,191,36,0.07)', borderColor: 'rgba(251,191,36,0.2)', color: '#fbbf24' }}>🚶 4K</span>
                    )}
                    {/* [V4.4-3] Badge 5K scope-aware */}
                    {a.modalidad === '5K' && (
                      <span className="text-[9px] font-black uppercase px-2.5 py-1 rounded-full border"
                        style={STYLE_5K_BADGE}>{get5KLabel(scope).short}</span>
                    )}
                    {!a.modalidad && (
                      <span className="text-[9px] font-black uppercase px-2.5 py-1 rounded-full border"
                        style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.25)' }}>—</span>
                    )}
                  </td>
                  <td data-label="Teléfono" className="p-4"><div className="flex items-center gap-2 text-cyan-400 text-[10px] font-mono"><Phone size={12} />{a.telefono || 'SIN_TLF'}</div></td>
                  <td data-label="Franela / Talla" className="p-4">
                    {hasNoShirt(a) ? (
                      <span className="text-[9px] font-black uppercase px-2 py-1 rounded border border-amber-400/50 bg-amber-500/10 text-amber-300">SIN FRANELA</span>
                    ) : (
                      <span className="text-xs font-mono bg-white/5 px-2 py-1 rounded border border-white/10 text-white">{a.talla_camiseta || 'N/A'}</span>
                    )}
                  </td>
                  <td data-label="Dorsal" className="p-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-white">{a.bib_number ? `#${a.bib_number}` : <Clock size={14} className="text-yellow-500/50" />}</span>
                      {a.rfid_epc && <span className="text-[8px] text-cyan-400 font-mono mt-1">RFID ✓</span>}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="rc-actions">
                      <button type="button" disabled={checking !== null} onClick={() => void requestEdit(a.id)} className="rc-edit" aria-label={`Editar a ${a.nombre} ${a.apellido}`}>{checking === a.id ? 'Verificando…' : 'Editar'}</button>
                      <button onClick={() => inspectComprobante(a)} className="p-2 rounded-lg bg-white/5 hover:bg-cyan-500 hover:text-black transition-all" title="Ver comprobante"><Eye size={16} /></button>
                      <button title="Cambiar verificación de pago" onClick={() => togglePago(a.id, a.pago_verificado)} disabled={isTogglingPayment === a.id}
                        className={`p-2 rounded-lg transition-all border ${a.pago_verificado ? 'bg-green-500/10 text-green-500 border-green-500/30 hover:bg-green-500 hover:text-black' : 'bg-white/5 text-gray-500 border-transparent hover:bg-white/10'}`}>
                        {isTogglingPayment === a.id ? <RefreshCw size={16} className="animate-spin" /> : <CheckSquare size={16} />}
                      </button>
                      <button title="Cambiar entrega de kit" onClick={() => toggleKit(a.id, a.kit_entregado)} disabled={isTogglingKit === a.id}
                        className={`p-2 rounded-lg transition-all border ${a.kit_entregado ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500 hover:text-black' : 'bg-white/5 text-gray-500 border-transparent hover:bg-amber-500/20 hover:text-amber-400'}`}>
                        {isTogglingKit === a.id ? <RefreshCw size={16} className="animate-spin" /> : <Gift size={16} />}
                      </button>
                      <button title="Eliminar inscripción" onClick={() => setAthleteToDelete(a)} className="p-2 rounded-lg bg-white/5 hover:bg-red-500 hover:text-black text-red-500 transition-all"><Trash2 size={16} /></button>
                      {editFailure?.id === a.id && <p role="alert" className="rc-edit-error">{editFailure.message}</p>}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredWeCanMove.map(a => (
                <tr key={`3k-${a.id}`} className="hover:bg-violet-500/[0.04] transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-xs uppercase flex flex-wrap items-center gap-2">
                      {a.nombre} {a.apellido}
                      <span className="text-[8px] px-2 py-0.5 rounded-full font-black border border-violet-400/25 bg-violet-500/10 text-violet-300">WE CAN MOVE</span>
                    </div>
                    <div className="flex flex-wrap gap-2 items-center mt-1">
                      <span className="text-[9px] font-mono text-gray-500">V-{a.cedula}</span>
                      <span className="text-[9px] text-violet-300">🐾 {a.nombre_mascota}</span>
                    </div>
                  </td>
                  <td data-label="Modalidad" className="p-4"><span className="text-[9px] font-black uppercase px-2.5 py-1 rounded-full border border-violet-400/25 bg-violet-500/10 text-violet-300">🐾 3K GRATIS</span></td>
                  <td data-label="Contacto" className="p-4">
                    <div className="text-cyan-400 text-[10px] font-mono flex items-center gap-1"><Phone size={12} />{a.telefono}</div>
                    <div className="text-[9px] text-gray-500 mt-1 break-all">{a.email}</div>
                  </td>
                  <td data-label="Mascota" className="p-4">
                    <div className="text-white text-xs font-bold">{a.nombre_mascota}</div>
                    <div className="text-[9px] text-gray-400">{a.tipo_mascota} · {a.raza_mascota}</div>
                  </td>
                  <td data-label="Estado" className="p-4">
                    <span className="text-[9px] text-green-400 font-black uppercase flex items-center gap-1"><CheckCircle size={12} /> Confirmado</span>
                    <span className="block text-[9px] text-gray-500 mt-1">Sin dorsal · {a.kit_entregado ? 'Kit entregado' : 'Kit pendiente'}</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="rc-actions">
                    <button onClick={() => setSelected3K(a)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-violet-500 hover:text-white transition-all" title="Ver inscripción 3K y datos de mascota">
                      <Eye size={16} />
                    </button>
                      <button type="button" title={a.kit_entregado ? 'Revertir entrega de kit' : 'Marcar kit entregado'}
                        aria-label={`Entrega de kit de ${a.nombre} ${a.apellido}`} aria-pressed={a.kit_entregado}
                        onClick={() => void marcarKit3K(a)} disabled={kit3KBusy !== null || access3K !== 'authorized'}
                        className={`p-2 rounded-lg transition-all border ${a.kit_entregado ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500 hover:text-black' : 'bg-white/5 text-gray-500 border-transparent hover:bg-amber-500/20 hover:text-amber-400'}`}>
                        {kit3KBusy === a.id ? <RefreshCw size={16} className="animate-spin" /> : <Gift size={16} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              </>}
            </tbody>
          </table>
        </div>
      </div>

      {/* PDF Modal — [V4.2-2] recibe scope */}
      {showPDFModal && (
        <PDFExportModal
          atletas={atletas}
          raceName={scope.name}
          scope={scope}
          onClose={() => setShowPDFModal(false)}
        />
      )}

      {/* V4.5 — Inspección 3K: solo lectura, sin pago/kit/comprobante/dorsal. */}
      {selected3K && createPortal(
        <div onClick={() => setSelected3K(null)} className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm">
          <div onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Inscripción WE CAN MOVE 3K"
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0d1019] border border-violet-500/30 rounded-3xl p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-[10px] text-violet-300 font-black tracking-widest uppercase">🐾 WE CAN MOVE · 3K GRATIS</p>
                <h4 className="text-2xl font-black text-white uppercase mt-1">{selected3K.nombre} {selected3K.apellido}</h4>
                <p className="text-[10px] text-gray-400 mt-2">21 noviembre 2026 · 5:00 PM · Ciudad Deportiva Universitaria</p>
              </div>
              <button onClick={() => setSelected3K(null)} className="p-2 bg-white/5 rounded-full text-white hover:bg-white/10" aria-label="Cerrar"><X size={18} /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {([
                ['Cédula', selected3K.cedula],
                ['Teléfono', selected3K.telefono],
                ['Correo', selected3K.email],
                ['Nacimiento', selected3K.fecha_nacimiento],
                ['Género', selected3K.genero === 'M' ? 'Masculino' : 'Femenino'],
                ['Movilidad reducida', selected3K.movilidad_reducida ? 'Sí' : 'No'],
                ['Mascota', selected3K.nombre_mascota],
                ['Especie', selected3K.tipo_mascota],
                ['Raza / descripción', selected3K.raza_mascota || 'No especificada'],
                ['Contacto emergencia', selected3K.contacto_emergencia || '—'],
                ['Teléfono emergencia', selected3K.telefono_emergencia || '—'],
                ['Registro', new Date(selected3K.created_at).toLocaleString('es-VE')],
              ] as [string, string][]).map(([label, value]) => (
                <div key={label} className="bg-white/[0.03] border border-white/5 p-4 rounded-xl min-w-0">
                  <p className="text-gray-500 text-[9px] font-black uppercase mb-1">{label}</p>
                  <p className="text-white text-xs font-semibold break-words">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 p-4 border border-green-500/25 bg-green-500/5 rounded-xl text-green-300 text-[10px] font-black uppercase">
              Inscripción confirmada · USD 0 · Sin pago, dorsal ni franela · {selected3K.kit_entregado ? 'Kit entregado' : 'Kit pendiente'}
            </div>
          </div>
        </div>, document.body
      )}

      {/* Panel de inspección */}
      {editing && createPortal(<EditarCorredor key={editing} id={editing} scope={scope} led={isLed}
        onClose={() => setEditing(null)} onSaved={() => {
          setEditing(null); setEditNotice('Ficha actualizada.'); void fetchAtletas();
        }} />, document.body)}
      {selectedAtleta && createPortal(
        <div onClick={() => { setSelectedAtleta(null); setIsAdminInscripcion(false); }}
          className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm">
          <div onClick={e => e.stopPropagation()}
            className="bg-[#0a0f14] border border-cyan-400/20 rounded-3xl w-full max-w-6xl overflow-hidden flex flex-col md:flex-row shadow-2xl animate-in zoom-in-95">

            {/* Panel izquierdo — comprobante */}
            <div className="flex-1 bg-black flex items-center justify-center p-4 min-h-[400px]">
              {imgLoading ? (
                <div className="text-center"><RefreshCw className="animate-spin text-cyan-400 mb-4" size={40} /><p className="text-cyan-400 text-xs uppercase">Buscando...</p></div>
              ) : isAdminInscripcion ? (
                /* [V4.2-1] Badge especial para inscripciones admin */
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto"
                    style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)' }}>
                    <ShieldCheck size={36} style={{ color: '#818cf8' }} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest mb-2" style={{ color: '#818cf8' }}>
                      Inscripción Admin
                    </p>
                    <p className="text-gray-500 text-xs uppercase">Sin comprobante de pago</p>
                    <p className="text-gray-600 text-[9px] uppercase mt-1">Registro directo desde dashboard</p>
                  </div>
                </div>
              ) : comprobanteUrl ? (
                <img src={comprobanteUrl} alt="comprobante" className="max-h-[80vh] object-contain shadow-2xl" />
              ) : (
                <div className="text-center">
                  <ShieldAlert size={60} className="text-gray-700 mb-4" />
                  <p className="text-gray-500 text-xs uppercase">{statusMsg}</p>
                </div>
              )}
            </div>

            {/* Panel derecho — datos del atleta */}
            <div className="w-full md:w-[350px] bg-[#0d1319] border-l border-white/5 p-8 flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h5 className="text-white font-black text-xl uppercase italic">Inspección</h5>
                  <p className="text-cyan-400 text-[9px] uppercase tracking-widest">
                    {isCoroScope(scope) ? '🔴 CORO 499' : scope.name}
                  </p>
                </div>
                <button onClick={() => { setSelectedAtleta(null); setIsAdminInscripcion(false); }} className="p-2 bg-white/5 rounded-full hover:bg-white/10"><X size={20} /></button>
              </div>

              {/* [V4-7] Alerta de mismatch */}
              {validateGenderCategoryConsistency(selectedAtleta) && (
                <div className="mb-4 p-3 rounded-xl border flex items-start gap-2"
                  style={{ background: 'rgba(239,68,68,0.08)', borderColor: 'rgba(239,68,68,0.3)' }}>
                  <ShieldAlert size={14} className="text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[9px] font-black uppercase text-red-400 mb-0.5">Conflicto Género / Categoría</p>
                    <p className="text-[9px] text-red-300/70">{validateGenderCategoryConsistency(selectedAtleta)}</p>
                    <p className="text-[9px] text-red-300/50 mt-1">Corregir en Supabase → tabla runners.</p>
                  </div>
                </div>
              )}

              <div className="space-y-3 overflow-y-auto flex-1">
                <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5">
                  <p className="text-gray-500 text-[9px] uppercase">Unidad</p>
                  <p className="text-white font-black text-sm uppercase flex justify-between">
                    {selectedAtleta.nombre} {selectedAtleta.apellido}
                    {selectedAtleta.pago_verificado && <ShieldCheck size={14} className="text-green-500" />}
                  </p>
                  <p className="text-cyan-400 font-mono text-xs">V-{selectedAtleta.cedula}</p>
                </div>
                {selectedAtleta.genero && (
                  <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5">
                    <p className="text-gray-500 text-[9px] uppercase">Género registrado</p>
                    <p className="font-black uppercase text-sm text-white">
                      {selectedAtleta.genero === 'M' ? '♂ Masculino' : '♀ Femenino'}
                    </p>
                  </div>
                )}
                <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5">
                  <p className="text-gray-500 text-[9px] uppercase">Modalidad</p>
                  {/* [V4.4-3] + 5K */}
                  <p className="font-black uppercase text-sm"
                    style={{ color: selectedAtleta.modalidad === '10K' ? '#00d4c8' : selectedAtleta.modalidad === '4K' ? '#fbbf24' : selectedAtleta.modalidad === '5K' ? COLOR_5K : 'rgba(255,255,255,0.25)' }}>
                    {selectedAtleta.modalidad === '10K' ? '🏃 10K Carrera'
                      : selectedAtleta.modalidad === '4K' ? '🚶 4K Caminata'
                      : selectedAtleta.modalidad === '5K' ? get5KLabel(scope).long
                      : '— Sin modalidad'}
                  </p>
                </div>
                <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5">
                  <p className="text-gray-500 text-[9px] uppercase">Categoría</p>
                  <p className="text-cyan-400 font-black uppercase">{selectedAtleta.categoria || 'SIN ASIGNAR'}</p>
                </div>
                <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5">
                  <p className="text-gray-500 text-[9px] uppercase">Teléfono</p>
                  <p className="text-white font-mono">{selectedAtleta.telefono || 'SIN REGISTRO'}</p>
                </div>
                <div className={`p-4 rounded-xl border ${hasNoShirt(selectedAtleta) ? 'border-amber-400/40 bg-amber-500/10' : 'border-white/5 bg-white/[0.03]'}`}>
                  <p className={`text-[9px] uppercase ${hasNoShirt(selectedAtleta) ? 'text-amber-300' : 'text-gray-500'}`}>Franela / Talla</p>
                  <p className={`font-mono uppercase ${hasNoShirt(selectedAtleta) ? 'text-amber-200 font-black' : 'text-white'}`}>
                    {hasNoShirt(selectedAtleta) ? 'PROMOCIÓN — SIN FRANELA' : (selectedAtleta.talla_camiseta || 'N/A')}
                  </p>
                  {hasNoShirt(selectedAtleta) && <p className="mt-1 text-[10px] text-amber-200/80">Entregar el kit sin camiseta.</p>}
                </div>
                {esPagoCashea(selectedAtleta) && (
                  <div className="p-4 rounded-xl border border-[#FCD34D]/30 bg-[#FCD34D]/[0.06] text-xs space-y-2">
                    <p className="font-black text-[#FCD34D] uppercase">Método: Cashea</p>
                    <div className="rounded-lg border border-[#FCD34D]/20 bg-black/20 p-3">
                      <p className="text-[10px] uppercase font-bold text-[#FCD34D]/70">Titular de Cashea (puede ser distinto del corredor)</p>
                      <p className="mt-1 break-words text-sm font-bold text-white">
                        {selectedAtleta.banco_origen?.trim() || 'No registrado en esta inscripción'}
                      </p>
                    </div>
                    <p className="text-white/75">
                      Comprobante de PRIMERA CUOTA. Comprueba la transacción en Cashea antes de aprobar.
                    </p>
                    <p className={selectedAtleta.pago_verificado ? 'text-emerald-300 font-bold' : 'text-amber-300 font-bold'}>
                      {selectedAtleta.pago_verificado ? 'Pago validado por administrador' : 'Pendiente de verificación'}
                    </p>
                  </div>
                )}
                <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5">
                  <p className="text-gray-500 text-[9px] uppercase">{esPagoCashea(selectedAtleta) ? "Identificador interno (no es referencia Cashea)" : "Referencia"}</p>
                  <p className={`font-mono break-all text-xs ${selectedAtleta.referencia_pago === 'INSCRIPCION_ADMIN' ? 'text-indigo-400' : 'text-green-400'}`}>
                    {selectedAtleta.referencia_pago || 'PENDIENTE'}
                  </p>
                </div>
                {selectedAtleta.repr_cedula && (
                  <div className="p-4 rounded-xl border" style={{ background: 'rgba(251,191,36,0.05)', borderColor: 'rgba(251,191,36,0.2)' }}>
                    <p className="text-[9px] uppercase font-black mb-2" style={{ color: 'rgba(251,191,36,0.6)' }}>👨‍👧 Representante</p>
                    <p className="text-white font-black text-xs uppercase">{selectedAtleta.repr_nombre} {selectedAtleta.repr_apellido}</p>
                    <p className="text-yellow-400 font-mono text-[10px] mt-0.5">V-{selectedAtleta.repr_cedula} · {selectedAtleta.repr_relacion}</p>
                    {selectedAtleta.repr_telefono && <p className="text-white/40 font-mono text-[10px] mt-0.5">{selectedAtleta.repr_telefono}</p>}
                  </div>
                )}
                <div className={`p-4 rounded-xl border flex items-center justify-between ${selectedAtleta.kit_entregado ? 'bg-amber-500/10 border-amber-500/30' : 'bg-white/[0.03] border-white/5'}`}>
                  <div>
                    <p className="text-gray-500 text-[9px] uppercase">Kit</p>
                    <p className={`font-black text-sm uppercase ${selectedAtleta.kit_entregado ? 'text-amber-400' : 'text-gray-500'}`}>{selectedAtleta.kit_entregado ? 'Entregado ✓' : 'Pendiente'}</p>
                  </div>
                  <button onClick={() => toggleKit(selectedAtleta.id, selectedAtleta.kit_entregado)} disabled={isTogglingKit === selectedAtleta.id}
                    className={`p-2 rounded-lg ${selectedAtleta.kit_entregado ? 'bg-amber-500/20 text-amber-400' : 'bg-white/5 text-gray-500 hover:text-amber-400'}`}>
                    {isTogglingKit === selectedAtleta.id ? <RefreshCw size={14} className="animate-spin" /> : <Gift size={14} />}
                  </button>
                </div>
                <button onClick={() => togglePago(selectedAtleta.id, selectedAtleta.pago_verificado)} disabled={isTogglingPayment === selectedAtleta.id}
                  className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-black uppercase transition-all ${selectedAtleta.pago_verificado ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-cyan-500 hover:bg-cyan-400 text-black'}`}>
                  {isTogglingPayment === selectedAtleta.id ? <RefreshCw size={14} className="animate-spin" /> : selectedAtleta.pago_verificado ? <><CheckCircle size={14} />PAGO VALIDADO</> : <><ShieldCheck size={14} />APROBAR PAGO</>}
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Modal confirmación eliminación */}
      {athleteToDelete && createPortal(
        <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md">
          <div className="bg-[#0a0a0a] border border-red-500/30 rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-start mb-6">
              <div className="bg-red-500/20 p-3 rounded-2xl"><AlertTriangle className="text-red-500" size={24} /></div>
              <button onClick={() => setAthleteToDelete(null)} className="text-gray-500 hover:text-white"><X size={20} /></button>
            </div>
            <h3 className="text-xl font-black text-white uppercase italic mb-2">Protocolo de Expurgo</h3>
            <p className="text-gray-400 text-sm mb-8">¿Eliminar a <span className="text-red-400 font-bold">{athleteToDelete.nombre} {athleteToDelete.apellido}</span>?</p>
            <div className="flex gap-4">
              <button onClick={() => setAthleteToDelete(null)} className="flex-1 py-4 rounded-xl bg-white/5 font-bold hover:bg-white/10">Cancelar</button>
              <button onClick={handleDelete} disabled={isDeleting}
                className="flex-1 py-4 rounded-xl bg-red-600 hover:bg-red-500 flex items-center justify-center gap-2 font-black uppercase text-xs">
                {isDeleting ? <RefreshCw className="animate-spin" size={14} /> : <Trash2 size={14} />} Confirmar
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

/* ────────────────────────────────────────────────────────────── */
/* MÓDULO REPRESENTANTES                                          */
/* ────────────────────────────────────────────────────────────── */

const ModuloRepresentantes = ({ scope }: { scope: RaceScope }) => {
  const [menores, setMenores]   = useState<Runner[]>([]);
  const [loading, setLoading]   = useState(true);
  const [searchTerm, setSearch] = useState('');
  const [selected, setSelected] = useState<Runner | null>(null);

  const fetchMenores = useCallback(async () => {
    setLoading(true);
    try {
      let q = supabase
        .from('runners')
        .select('id,nombre,apellido,cedula,categoria,modalidad,genero,bib_number,repr_nombre,repr_apellido,repr_cedula,repr_telefono,repr_email,repr_relacion,created_at')
        .not('repr_cedula', 'is', null)
        .order('created_at', { ascending: false });
      q = applyScopeFilter(q, scope);
      const { data, error } = await q;
      if (error) throw error;
      setMenores(data || []);
    } catch (err) { console.error('[MIA] ModuloRepresentantes:', err); }
    finally { setLoading(false); }
  }, [scope.raceId, scope.legacy]);

  useEffect(() => { fetchMenores(); }, [fetchMenores]);

  const filtered = useMemo(() => {
    if (!searchTerm) return menores;
    const t = searchTerm.toLowerCase();
    return menores.filter(r =>
      `${r.nombre} ${r.apellido} ${r.cedula} ${r.repr_nombre ?? ''} ${r.repr_apellido ?? ''} ${r.repr_cedula ?? ''}`.toLowerCase().includes(t)
    );
  }, [menores, searchTerm]);

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black italic uppercase text-white tracking-widest" style={{ fontFamily: 'Barlow Condensed,sans-serif' }}>
            Menores Inscritos
          </h2>
          <p className="text-[9px] text-gray-500 uppercase tracking-widest mt-1">
            {scope.name} · {menores.length} menor{menores.length !== 1 ? 'es' : ''} registrado{menores.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
          <input type="text" placeholder="Buscar atleta o representante..."
            value={searchTerm} onChange={e => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-[10px] uppercase font-bold outline-none focus:border-yellow-500/30 transition-all text-white" />
        </div>
      </div>

      {!loading && menores.length === 0 && (
        <div className="py-20 text-center bg-white/[0.02] rounded-2xl border border-white/5">
          <Baby size={40} className="mx-auto mb-4 text-yellow-400/30" />
          <p className="text-[10px] font-black tracking-[0.4em] text-gray-500 uppercase">
            No hay menores inscritos en {scope.name}
          </p>
        </div>
      )}

      {(loading || filtered.length > 0) && (
        <div className="bg-black/40 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-white/5">
                  <th className="p-4 text-left text-[9px] uppercase text-gray-400">Atleta Menor</th>
                  <th className="p-4 text-left text-[9px] uppercase text-gray-400">Dorsal / Cat.</th>
                  <th className="p-4 text-left text-[9px] uppercase text-gray-400">Representante</th>
                  <th className="p-4 text-left text-[9px] uppercase text-gray-400">Contacto</th>
                  <th className="p-4 text-left text-[9px] uppercase text-gray-400">Relación</th>
                  <th className="p-4 text-center text-[9px] uppercase text-gray-400">Detalle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {loading ? (
                  <tr><td colSpan={6} className="p-20 text-center text-yellow-400 font-black animate-pulse uppercase text-[10px]">Cargando menores...</td></tr>
                ) : filtered.map(r => (
                  <tr key={r.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-4">
                      <p className="font-bold text-xs uppercase text-white">{r.nombre} {r.apellido}</p>
                      <p className="text-[9px] text-gray-500 font-mono mt-0.5">V-{r.cedula}</p>
                    </td>
                    <td className="p-4">
                      <p className="font-black text-white text-sm">{r.bib_number ? `#${r.bib_number}` : '—'}</p>
                      {r.modalidad ? (
                        r.modalidad === '5K' ? (
                          /* [V4.4-5] 5K ya no se pinta como 4K */
                          <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded-full border mt-1 inline-block"
                            style={STYLE_5K_BADGE}>
                            {get5KLabel(scope).short}
                          </span>
                        ) : (
                          <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded-full border mt-1 inline-block"
                            style={r.modalidad === '10K'
                              ? { background: 'rgba(0,212,200,0.07)', borderColor: 'rgba(0,212,200,0.2)', color: '#00d4c8' }
                              : { background: 'rgba(251,191,36,0.07)', borderColor: 'rgba(251,191,36,0.2)', color: '#fbbf24' }}>
                            {r.modalidad === '10K' ? '🏃 10K' : '🚶 4K'}
                          </span>
                        )
                      ) : (
                        <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded-full border mt-1 inline-block"
                          style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.25)' }}>—</span>
                      )}
                    </td>
                    <td className="p-4">
                      {r.repr_nombre ? (
                        <>
                          <p className="font-bold text-xs uppercase text-white">{r.repr_nombre} {r.repr_apellido}</p>
                          <p className="text-[9px] text-yellow-400/70 font-mono mt-0.5">V-{r.repr_cedula}</p>
                        </>
                      ) : (
                        <span className="text-[9px] text-gray-600 uppercase font-black">Sin datos</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-400">
                        <Phone size={11} />{r.repr_telefono || '—'}
                      </div>
                      {r.repr_email && <p className="text-[9px] text-white/30 mt-0.5 font-mono truncate max-w-[160px]">{r.repr_email}</p>}
                    </td>
                    <td className="p-4">
                      <span className="text-[9px] font-black uppercase px-2 py-1 rounded-lg"
                        style={{ background: 'rgba(251,191,36,0.07)', border: '1px solid rgba(251,191,36,0.2)', color: '#fbbf24' }}>
                        {r.repr_relacion || '—'}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <button onClick={() => setSelected(r)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-yellow-500/20 hover:text-yellow-300 text-gray-400 transition-all">
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selected && createPortal(
        <div onClick={() => setSelected(null)}
          className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm">
          <div onClick={e => e.stopPropagation()}
            className="bg-[#0a0f14] border border-yellow-400/20 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between px-8 pt-7 pb-5 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.2)' }}>
                  <Baby size={18} style={{ color: '#fbbf24' }} />
                </div>
                <div>
                  <h4 className="text-white font-black text-lg uppercase italic">Ficha de Menor</h4>
                  <p className="text-yellow-400/60 text-[9px] uppercase tracking-widest">Representante registrado</p>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="p-2 bg-white/5 rounded-full hover:bg-white/10"><X size={18} /></button>
            </div>
            <div className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-4">
                <p className="text-[9px] font-black uppercase tracking-widest mb-3" style={{ color: 'rgba(0,212,200,0.6)' }}>👤 Atleta</p>
                {[
                  ['Nombre completo', `${selected.nombre} ${selected.apellido}`, 'text-white'],
                  ['Cédula', `V-${selected.cedula}`, 'text-cyan-400 font-mono'],
                  ['Dorsal', selected.bib_number ? `#${selected.bib_number}` : 'Sin asignar', 'text-white text-2xl italic'],
                  ['Categoría', selected.categoria || '—', 'text-cyan-400 uppercase tracking-wide'],
                ].map(([lbl, val, cls]) => (
                  <div key={lbl} className="bg-white/[0.03] p-4 rounded-xl border border-white/5">
                    <p className="text-gray-400 text-[9px] uppercase mb-1">{lbl}</p>
                    <p className={`font-black ${cls}`}>{val}</p>
                  </div>
                ))}
                <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5">
                  <p className="text-gray-400 text-[9px] uppercase mb-1">Modalidad</p>
                  {selected.modalidad ? (
                    selected.modalidad === '5K' ? (
                      /* [V4.4-5] 5K scope-aware */
                      <span className="font-black uppercase text-sm px-3 py-1 rounded-full"
                        style={{ background: 'rgba(167,139,250,0.08)', border: '1px solid rgba(167,139,250,0.2)', color: COLOR_5K }}>
                        {get5KLabel(scope).long}
                      </span>
                    ) : (
                      <span className="font-black uppercase text-sm px-3 py-1 rounded-full"
                        style={selected.modalidad === '10K'
                          ? { background: 'rgba(0,212,200,0.08)', border: '1px solid rgba(0,212,200,0.2)', color: '#00d4c8' }
                          : { background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.2)', color: '#fbbf24' }}>
                        {selected.modalidad === '10K' ? '🏃 10K Carrera' : '🚶 4K Caminata'}
                      </span>
                    )
                  ) : (
                    <span className="font-black uppercase text-sm px-3 py-1 rounded-full"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.25)' }}>
                      — Sin modalidad
                    </span>
                  )}
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-[9px] font-black uppercase tracking-widest mb-3" style={{ color: 'rgba(251,191,36,0.6)' }}>👨‍👧 Representante</p>
                {[
                  ['Nombre completo', `${selected.repr_nombre} ${selected.repr_apellido}`, 'text-white'],
                  ['Cédula', `V-${selected.repr_cedula}`, 'text-yellow-400 font-mono'],
                  ['Teléfono', selected.repr_telefono || '—', 'text-white font-mono'],
                  ['Relación con el atleta', selected.repr_relacion || '—', 'text-yellow-400'],
                ].map(([lbl, val, cls]) => (
                  <div key={lbl} className="p-4 rounded-xl border" style={{ background: 'rgba(251,191,36,0.04)', borderColor: 'rgba(251,191,36,0.15)' }}>
                    <p className="text-gray-400 text-[9px] uppercase mb-1">{lbl}</p>
                    <p className={`font-black uppercase ${cls}`}>{val}</p>
                  </div>
                ))}
                {selected.repr_email && (
                  <div className="p-4 rounded-xl border" style={{ background: 'rgba(251,191,36,0.04)', borderColor: 'rgba(251,191,36,0.15)' }}>
                    <p className="text-gray-400 text-[9px] uppercase mb-1">Email</p>
                    <p className="text-white font-mono text-xs break-all font-black">{selected.repr_email}</p>
                  </div>
                )}
              </div>
            </div>
            <div className="px-8 pb-7">
              <button onClick={() => setSelected(null)}
                className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-black uppercase text-xs tracking-widest transition-all">
                Cerrar
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

/* ────────────────────────────────────────────────────────────── */
/* ESCUADRONES LIST — [V4-4] scoped por carrera                   */
/* ────────────────────────────────────────────────────────────── */

const EscuadronesList = ({ scope }: { scope: RaceScope }) => {
  const [equipos, setEquipos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        let tq = supabase.from('teams').select('*');
        if (scope.legacy) tq = tq.is('race_id', null);
        else if (scope.raceId) tq = tq.eq('race_id', scope.raceId);
        const { data: td, error: te } = await tq;
        if (te) throw te;
        if (!td?.length) { setEquipos([]); return; }
        const ids = [...new Set(td.flatMap(t => [t.runner_m1_id, t.runner_m2_id, t.runner_f1_id, t.runner_f2_id]).filter(Boolean))];
        const { data: rd, error: re } = await supabase.from('runners').select('id,nombre,apellido,bib_number,telefono,talla_camiseta,categoria').in('id', ids);
        if (re) throw re;
        const bibs = (rd || []).map(r => r.bib_number).filter(Boolean);
        const { data: resd } = bibs.length > 0
          ? await supabase.from('race_results').select('bib_number,tiempo_chip').in('bib_number', bibs)
          : { data: [] as any[] };
        const resMap = new Map((resd || []).map(r => [r.bib_number, r]));
        const runMap = new Map(rd?.map(r => [r.id, r]));
        const proc = td.map(team => {
          const mids = [team.runner_m1_id, team.runner_m2_id, team.runner_f1_id, team.runner_f2_id];
          let tot = 0; let allF = true;
          const dm = mids.map(id => {
            const m = runMap.get(id);
            if (!m) return null;
            const s = parseTimeToSeconds(resMap.get((m as any).bib_number)?.tiempo_chip);
            if (s > 0) tot += s; else allF = false;
            return { nombre: `${m.nombre} ${m.apellido}`, bib: m.bib_number, telefono: m.telefono, talla_camiseta: m.talla_camiseta, categoria: m.categoria, tiempoStr: s > 0 ? formatSeconds(s) : 'EN PISTA', secs: s };
          }).filter(Boolean);
          return { ...team, members: dm, totalTimeStr: allF && tot > 0 ? formatSeconds(tot) : 'OPERATIVO', totalSeconds: allF ? tot : 0 };
        });
        proc.sort((a, b) => { if (a.totalSeconds === 0) return 1; if (b.totalSeconds === 0) return -1; return a.totalSeconds - b.totalSeconds; });
        setEquipos(proc);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    })();
  }, [scope.raceId, scope.legacy]);

  if (loading) return (
    <div className="py-20 text-center bg-white/[0.02] rounded-2xl border border-white/5 animate-pulse">
      <Users className="h-10 w-10 text-cyan-500 mx-auto mb-4" />
      <p className="text-[10px] font-black tracking-[0.4em] text-cyan-500 uppercase">Enlazando Escuadrones...</p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in">
      {equipos.length === 0 ? (
        <div className="col-span-full py-20 text-center bg-white/[0.02] rounded-2xl border border-white/5">
          <p className="text-[10px] font-black tracking-[0.4em] text-gray-500 uppercase">No hay escuadrones activos en {scope.name}</p>
        </div>
      ) : equipos.map((eq, i) => (
        <div key={eq.id} className="bg-black/40 border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden hover:border-cyan-500/30 transition-all">
          <div className="absolute top-0 right-0 bg-cyan-500 text-black font-black text-xs px-4 py-1 rounded-bl-xl">RANGO #{i + 1}</div>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-cyan-500/10 p-3 rounded-xl border border-cyan-500/20"><Users size={20} className="text-cyan-400" /></div>
            <div>
              <h3 className="text-xl font-black text-white italic uppercase">{eq.team_name}</h3>
              <p className="text-[9px] text-gray-400 uppercase">Fuerza: {eq.members.length}/4</p>
            </div>
          </div>
          <div className="space-y-3 mb-6">
            {eq.members.map((m: any, j: number) => (
              <div key={j} className="flex justify-between items-center bg-white/[0.03] p-3 rounded-xl border border-white/5">
                <div>
                  <span className="text-xs font-bold text-white uppercase block">{m.nombre}</span>
                  <span className="text-[9px] text-gray-500 font-mono">#{m.bib || '---'} — {m.categoria || 'SIN CAT'} — {m.talla_camiseta || 'N/A'}</span>
                </div>
                <span className={`text-xs font-mono font-bold px-3 py-1 rounded-lg ${m.secs > 0 ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'bg-white/5 text-gray-400'}`}>{m.tiempoStr}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-4 flex justify-between items-end">
            <span className="text-[10px] text-gray-500 font-black uppercase">Tiempo Combinado</span>
            <span className={`text-3xl font-black italic ${eq.totalSeconds > 0 ? 'text-white' : 'text-gray-600'}`}>{eq.totalTimeStr}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

/* ────────────────────────────────────────────────────────────── */
/* PRE-RACE OVERLAY                                               */
/* ────────────────────────────────────────────────────────────── */

const PreRaceOverlay: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [seconds, setSeconds] = useState(60);
  const [fired, setFired]     = useState(false);
  const intRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intRef.current = setInterval(() => {
      setSeconds(p => {
        if (p <= 1) { clearInterval(intRef.current!); setFired(true); return 0; }
        return p - 1;
      });
    }, 1000);
    return () => { if (intRef.current) clearInterval(intRef.current); };
  }, []);

  const pct = seconds / 60;
  const r   = pct > 0.5 ? Math.round((1 - pct) * 2 * 255) : 255;
  const g   = pct > 0.5 ? 255 : Math.round(pct * 2 * 255);
  const color = `rgb(${r},${g},0)`;
  const glow  = `rgba(${r},${g},0,0.35)`;
  const radius = 140; const circ = 2 * Math.PI * radius; const dash = circ * (1 - seconds / 60);

  return createPortal(
    <div className="fixed inset-0 z-[9999999] flex flex-col items-center justify-center"
      style={{ background: fired ? 'rgba(0,255,80,0.08)' : 'rgba(0,0,0,0.96)', backdropFilter: 'blur(8px)', transition: 'background 0.4s' }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at center, ${glow} 0%, transparent 65%)`, animation: seconds <= 10 && !fired ? 'prerace-pulse 0.5s ease infinite' : undefined }} />
      <style>{`@keyframes prerace-pulse{0%,100%{opacity:0.6}50%{opacity:1}}@keyframes fired-bounce{0%{transform:scale(0.7);opacity:0}60%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}`}</style>
      {!fired ? (
        <>
          <p className="text-white/40 text-xs font-black uppercase tracking-[0.5em] mb-12">PRE-CARRERA · ALERTA ATLETAS</p>
          <div className="relative flex items-center justify-center mb-12">
            <svg width="320" height="320" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="160" cy="160" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
              <circle cx="160" cy="160" r={radius} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
                strokeDasharray={circ} strokeDashoffset={dash}
                style={{ transition: 'stroke-dashoffset 0.9s linear,stroke 0.5s ease', filter: `drop-shadow(0 0 12px ${color})` }} />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="font-black tabular-nums leading-none"
                style={{ fontSize: '9rem', color, textShadow: `0 0 40px ${color}`, fontFamily: 'Barlow Condensed,sans-serif', fontStyle: 'italic', transition: 'color 0.5s' }}>
                {seconds}
              </span>
              <span className="text-white/30 text-xs font-black uppercase tracking-[0.4em] mt-1">SEGUNDOS</span>
            </div>
          </div>
          <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.3em]">RAYOCERO RUNNING · VALKYRON GROUP</p>
          <button onClick={onClose} className="absolute top-8 right-8 text-white/20 hover:text-white/60 text-xs font-black uppercase flex items-center gap-2"><X size={14} /> Cerrar</button>
        </>
      ) : (
        <div className="flex flex-col items-center gap-6" style={{ animation: 'fired-bounce 0.6s cubic-bezier(0.16,1,0.3,1) forwards' }}>
          <div style={{ fontSize: '8rem', lineHeight: 1 }}>🏁</div>
          <p className="text-white font-black text-4xl uppercase italic" style={{ fontFamily: 'Barlow Condensed,sans-serif' }}>¡CARRERA INICIADA!</p>
          <p className="text-white/40 text-xs uppercase tracking-[0.4em]">Pistola disparada · Corredores en pista</p>
          <button onClick={onClose} className="mt-8 px-8 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-black uppercase text-xs">Cerrar</button>
        </div>
      )}
    </div>,
    document.body
  );
};

/* ────────────────────────────────────────────────────────────── */
/* TELEMETRY MODULE — [V4-5] race_signals con race_id             */
/* ────────────────────────────────────────────────────────────── */

type RaceState = 'idle' | 'running' | 'paused' | 'finished';

const TelemetryModule = ({ scope }: { scope: RaceScope }) => {
  const [raceState, setRaceState]       = useState<RaceState>('idle');
  const [elapsedMs, setElapsedMs]       = useState(0);
  const [startTs, setStartTs]           = useState<number | null>(null);
  const [pausedMs, setPausedMs]         = useState(0);
  const [officialStart, setOfficialStart] = useState<string | null>(null);
  const tickTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [gunFlash, setGunFlash]         = useState(false);
  const [savingStart, setSavingStart]   = useState(false);
  const [saveMsg, setSaveMsg]           = useState<{ text: string; ok: boolean } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (raceState !== 'running' || startTs === null) return;
    // 20 actualizaciones/s en pantalla: cronómetro calculado con Date.now(),
    // sin hacer 60 re-renders por segundo de toda la interfaz.
    const tick = () => setElapsedMs(Math.max(0, Date.now() - startTs + pausedMs));
    tick();
    tickTimerRef.current = setInterval(tick, 50);
    return () => {
      if (tickTimerRef.current) clearInterval(tickTimerRef.current);
      tickTimerRef.current = null;
    };
  }, [raceState, startTs, pausedMs]);

  const fmt = (ms: number) => {
    const cs = Math.floor(ms / 10) % 100;
    const ts = Math.floor(ms / 1000);
    const s = ts % 60; const m = Math.floor(ts / 60) % 60; const h = Math.floor(ts / 3600);
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
  };

  const handleFire = async () => {
    const now = Date.now(); const iso = new Date(now).toISOString();
    setGunFlash(true); setTimeout(() => setGunFlash(false), 600);
    setStartTs(now); setPausedMs(0); setElapsedMs(0); setRaceState('running'); setOfficialStart(iso);
    setSavingStart(true); setSaveMsg(null);
    try {
      let q = supabase.from('runners').update({ start_time: iso, race_status: 'in_progress' }).is('start_time', null);
      q = applyScopeFilter(q, scope);
      const { error } = await q;
      if (error) throw error;
      await supabase.from('race_signals').insert({ type: 'race_start', message: iso, created_by: 'admin', race_id: scope.raceId });
      setSaveMsg({ text: `✅ Pistola disparada · ${scope.name}`, ok: true });
    } catch (err: any) {
      setSaveMsg({ text: `⚠️ ${err.message}`, ok: false });
    } finally {
      setSavingStart(false);
      setTimeout(() => setSaveMsg(null), 5000);
    }
  };

  const handlePR = () => {
    if (raceState === 'running') { setPausedMs(elapsedMs); setRaceState('paused'); }
    else if (raceState === 'paused') { setStartTs(Date.now()); setRaceState('running'); }
  };
  const handleReset  = () => { setRaceState('idle'); setElapsedMs(0); setStartTs(null); setPausedMs(0); setOfficialStart(null); setSaveMsg(null); setConfirmReset(false); };
  const handleFinish = () => { if (tickTimerRef.current) clearInterval(tickTimerRef.current); tickTimerRef.current = null; setRaceState('finished'); };

  const SC: Record<RaceState, string> = { idle: 'rgba(100,100,120,1)', running: '#00f2ff', paused: '#fbbf24', finished: '#22c55e' };
  const SG: Record<RaceState, string> = { idle: 'transparent', running: 'rgba(0,242,255,0.15)', paused: 'rgba(251,191,36,0.15)', finished: 'rgba(34,197,94,0.15)' };
  const SL: Record<RaceState, string> = { idle: 'EN ESPERA', running: 'EN CURSO', paused: 'PAUSADO', finished: 'FINALIZADO' };
  const color = SC[raceState]; const glow = SG[raceState];

  return (
    <>
      {gunFlash && createPortal(<div className="fixed inset-0 z-[9999998] pointer-events-none" style={{ background: 'rgba(255,255,255,0.18)', animation: 'gun-flash-anim 0.55s ease-out forwards' }} />, document.body)}
      <style>{`@keyframes gun-flash-anim{0%{opacity:1}100%{opacity:0}}@keyframes chrono-blink{0%,100%{opacity:1}50%{opacity:0.3}}`}</style>
      <div className="space-y-6 animate-in fade-in max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black italic uppercase text-white tracking-widest" style={{ fontFamily: 'Barlow Condensed,sans-serif' }}>Control de Carrera</h2>
            <p className="text-[9px] text-gray-500 uppercase mt-1">{scope.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}`, animation: raceState === 'running' ? 'chrono-blink 1s ease infinite' : undefined }} />
            <span className="text-xs font-black uppercase" style={{ color }}>{SL[raceState]}</span>
          </div>
        </div>
        <div className="relative rounded-3xl overflow-hidden border"
          style={{ borderColor: `${color}30`, background: 'linear-gradient(135deg,rgba(0,0,0,0.6),rgba(0,0,0,0.4))', boxShadow: `inset 0 0 80px ${glow}` }}>
          {raceState === 'running' && <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 50% 0%,${glow} 0%,transparent 60%)` }} />}
          <div className="relative z-10 p-10 flex flex-col items-center">
            <p className="text-[9px] text-gray-500 uppercase tracking-[0.4em] mb-4 font-black">CRONÓMETRO OFICIAL</p>
            <div className="font-black tabular-nums leading-none mb-2"
              style={{ fontSize: 'clamp(5rem,14vw,9rem)', color, textShadow: raceState === 'running' ? `0 0 30px ${color},0 0 60px ${glow}` : 'none', fontFamily: 'Barlow Condensed,sans-serif', fontStyle: 'italic', animation: raceState === 'paused' ? 'chrono-blink 0.8s ease infinite' : undefined, transition: 'color 0.4s' }}>
              {fmt(elapsedMs)}
            </div>
            {officialStart && <p className="text-[9px] font-mono uppercase mb-8" style={{ color: `${color}80` }}>PISTOLA: {new Date(officialStart).toLocaleTimeString('es-VE', { hour12: false })}</p>}
            {saveMsg && (
              <div className={`mb-6 px-5 py-3 rounded-xl text-xs font-black uppercase border ${saveMsg.ok ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'}`}>
                {savingStart && <RefreshCw size={12} className="inline animate-spin mr-2" />}{saveMsg.text}
              </div>
            )}
            <div className="flex flex-wrap gap-3 justify-center">
              {raceState === 'idle' && (
                <button onClick={handleFire} disabled={savingStart}
                  className="px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-black flex items-center gap-3 text-sm disabled:opacity-50"
                  style={{ background: 'linear-gradient(135deg,#22c55e,#16a34a)', boxShadow: '0 0 32px rgba(34,197,94,0.4)' }}>
                  {savingStart ? <RefreshCw size={20} className="animate-spin" /> : <Zap size={20} />} DISPARAR PISTOLA
                </button>
              )}
              {(raceState === 'running' || raceState === 'paused') && (
                <button onClick={handlePR}
                  className="px-8 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 text-sm border"
                  style={{ background: raceState === 'running' ? 'rgba(251,191,36,0.1)' : 'rgba(0,242,255,0.1)', borderColor: raceState === 'running' ? 'rgba(251,191,36,0.3)' : 'rgba(0,242,255,0.3)', color: raceState === 'running' ? '#fbbf24' : '#00f2ff' }}>
                  {raceState === 'running' ? '⏸ PAUSAR' : '▶ REANUDAR'}
                </button>
              )}
              {(raceState === 'running' || raceState === 'paused') && (
                <button onClick={handleFinish} className="px-8 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 text-sm border border-green-500/30 bg-green-500/10 text-green-400 hover:bg-green-500/20">
                  🏁 FINALIZAR
                </button>
              )}
              {raceState !== 'idle' && (
                <button onClick={() => setConfirmReset(true)} className="px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-2 border border-red-500/20 bg-red-500/5 text-red-400 hover:bg-red-500/15">
                  <RefreshCw size={14} /> RESET
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="bg-black/40 border border-white/[0.08] rounded-2xl p-6">
          <div className="flex items-start gap-4 mb-5">
            <div className="w-8 h-8 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0"
              style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444' }}>1</div>
            <div>
              <p className="text-white font-black uppercase tracking-widest text-sm">Alerta Pre-Carrera</p>
              <p className="text-gray-500 text-[10px] uppercase mt-0.5">Countdown 60s en pantalla de atletas</p>
            </div>
          </div>
          <PreRaceButton seconds={60} />
        </div>
        {confirmReset && createPortal(
          <div className="fixed inset-0 z-[9999999] flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
            <div className="bg-[#0a0a0a] border border-red-500/30 rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95">
              <div className="bg-red-500/15 p-3 rounded-2xl w-fit mb-5"><AlertTriangle className="text-red-500" size={24} /></div>
              <h3 className="text-xl font-black text-white uppercase italic mb-2">Resetear Cronómetro</h3>
              <p className="text-gray-400 text-sm mb-8">Vuelve a cero. <span className="text-red-400">No borra Supabase.</span></p>
              <div className="flex gap-3">
                <button onClick={() => setConfirmReset(false)} className="flex-1 py-4 rounded-xl bg-white/5 font-bold hover:bg-white/10 text-sm">Cancelar</button>
                <button onClick={handleReset} className="flex-1 py-4 rounded-xl bg-red-600 hover:bg-red-500 font-black uppercase text-xs flex items-center justify-center gap-2">
                  <RefreshCw size={14} /> Confirmar
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
      </div>
    </>
  );
};

/* ────────────────────────────────────────────────────────────── */
/* MAIN DASHBOARD                                                  */
/* ────────────────────────────────────────────────────────────── */

export default function AdminDashboard() {
  const [activeTab, setActiveTab]     = useState<'overview' | 'race_config' | 'results' | 'teams' | 'kit_delivery' | 'kit_chequeo' | 'telemetry' | 'inscripcion' | 'menores'>('overview');
  const [totalAtletas, setTotalAtletas] = useState(0);
  const [totalVerificado, setTotalVerificado] = useState(true);
  const [raceScope, setRaceScope]     = useState<RaceScope | null>(null);
  const updateTotals = useCallback((count: number, verified: boolean) => {
    setTotalAtletas(count);
    setTotalVerificado(verified);
  }, []);

  // [V4.7] El acceso administrativo no depende de una ruta externa de login:
  // si no existe sesión Supabase Auth, presentamos el formulario aquí mismo.
  // La autorización específica para leer 3K se comprueba en AtletasList/RLS.
  const [authStatus, setAuthStatus] = useState<'checking' | 'signed-in' | 'signed-out'>('checking');
  const [authEmail, setAuthEmail] = useState('');
  const [loginEmail, setLoginEmail] = useState('adminrayocero@gmail.com');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [logoutBusy, setLogoutBusy] = useState(false);
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [authRevision, setAuthRevision] = useState(0);

  useEffect(() => {
    // Supabase Auth v2 entrega INITIAL_SESSION, SIGNED_IN y SIGNED_OUT;
    // este listener también cubre cambios de sesión desde otras pantallas.
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthEmail(session?.user?.email ?? '');
      setAuthStatus(session?.user ? 'signed-in' : 'signed-out');
      // No realizar solicitudes asíncronas a Supabase dentro de este callback.
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    if (logoutBusy) return;
    setLogoutBusy(true);
    setAuthMessage(null);
    try {
      // «local» finaliza solo la sesión de este dispositivo/navegador.
      // El cliente Supabase elimina su token persistido y notifica SIGNED_OUT.
      const { error } = await supabase.auth.signOut({ scope: 'local' });
      if (error && error.name !== 'AuthSessionMissingError') throw error;
      setAuthStatus('signed-out');
      setAuthEmail('');
      setLoginPassword('');
      setActiveTab('overview');
      setRaceScope(null);
      setTotalAtletas(0);
      setTotalVerificado(false);
      setAuthRevision(prev => prev + 1);
    } catch (error: any) {
      setAuthMessage(error?.message || 'No se pudo cerrar la sesión de Supabase.');
    } finally {
      setLogoutBusy(false);
    }
  };

  const handleAdminLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loginBusy) return;
    setLoginBusy(true);
    setAuthMessage(null);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail.trim().toLowerCase(),
        password: loginPassword,
      });
      if (error) throw error;
      if (!data.user) throw new Error('Supabase no devolvió un usuario autenticado.');
      setLoginPassword('');
      setAuthStatus('signed-in');
      setAuthEmail(data.user.email || '');
      setRaceScope(null);
      setActiveTab('overview');
      setTotalAtletas(0);
      setTotalVerificado(false);
      // Remonta los módulos al cambiar de usuario, evitando resultados de la
      // sesión anterior; la validación 3K vuelve a ejecutarse con el nuevo UID.
      setAuthRevision(prev => prev + 1);
    } catch (error: any) {
      setLoginPassword('');
      setAuthMessage(error?.message || 'No se pudo iniciar sesión. Verifica las credenciales.');
    } finally {
      setLoginBusy(false);
    }
  };

  if (authStatus !== 'signed-in') {
    return (
      <div className="min-h-screen bg-[#050505] text-white font-sans flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-md rounded-3xl border border-cyan-500/20 bg-[#0b0f12] p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500 flex items-center justify-center">
              <ShieldCheck className="text-black" size={25} />
            </div>
            <div>
              <h1 className="text-xl uppercase font-black italic">RayoCero HQ</h1>
              <p className="text-[9px] uppercase tracking-widest text-gray-500">Valkyron Group · Acceso administrativo</p>
            </div>
          </div>
          {authStatus === 'checking' ? (
            <div className="py-10 flex items-center justify-center gap-3 text-xs uppercase font-bold text-cyan-400">
              <RefreshCw size={17} className="animate-spin" /> Verificando sesión...
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-black uppercase mb-2">Iniciar sesión</h2>
              <p className="text-sm text-gray-400 mb-6">Ingresa con la cuenta administrativa de Supabase Auth para consultar los inscritos de WE CAN MOVE 3K.</p>
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <label className="block">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Correo administrativo</span>
                  <input type="email" autoComplete="username" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                    className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white outline-none focus:border-cyan-400" />
                </label>
                <label className="block">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Contraseña de Supabase Auth</span>
                  <input type="password" autoComplete="current-password" required value={loginPassword} onChange={e => setLoginPassword(e.target.value)}
                    className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white outline-none focus:border-cyan-400" />
                </label>
                <button type="submit" disabled={loginBusy} className="w-full rounded-xl bg-cyan-500 px-5 py-3.5 text-black uppercase font-black text-xs tracking-widest hover:bg-cyan-400 disabled:opacity-50 flex items-center justify-center gap-2">
                  {loginBusy ? <RefreshCw size={16} className="animate-spin" /> : <ShieldCheck size={16} />}
                  {loginBusy ? 'Autenticando...' : 'Entrar al dashboard'}
                </button>
              </form>
              {authMessage && <p role="alert" className="mt-4 text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg p-3 break-words">{authMessage}</p>}
              <p className="mt-6 text-[10px] text-gray-500">La contraseña corresponde al usuario de Authentication → Users. La lectura del 3K continúa protegida por su política RLS.</p>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30">
      <nav className="border-b border-white/5 bg-black/50 backdrop-blur-xl sticky top-0 z-[100]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 bg-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <ShieldCheck className="text-black" size={24} />
            </div>
            <div>
              <h1 className="text-lg font-black italic uppercase leading-none">RayoCero HQ</h1>
              <p className="text-[8px] text-gray-500 uppercase tracking-widest mt-1">
                Valkyron Group{raceScope ? ` · ${isCoroScope(raceScope) ? '🔴 CORO 499' : raceScope.name}` : ''}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <button type="button" onClick={() => void handleLogout()} disabled={logoutBusy}
              className="flex items-center gap-2 text-[10px] uppercase text-gray-400 hover:text-white disabled:opacity-50">
              {logoutBusy ? <RefreshCw size={16} className="animate-spin" /> : <LogOut size={16} />}
              {logoutBusy ? 'Cerrando sesión...' : 'Cerrar sesión'}
            </button>
            {authEmail && <span className="text-[9px] text-gray-500 break-all max-w-[220px] text-right">{authEmail}</span>}
          </div>
        </div>
      </nav>

      {authMessage && <div role="alert" className="max-w-7xl mx-auto mt-4 p-3 border border-red-500/30 bg-red-500/10 rounded-xl text-red-200 text-xs">{authMessage}</div>}
      <main key={authRevision} className="max-w-7xl mx-auto px-6 py-12">
        <RaceScopeBar scope={raceScope} onChange={setRaceScope} />

        <div className="flex flex-wrap gap-4 mb-12 border-b border-white/5 pb-6">
          {[
            { id: 'overview',     label: 'Dashboard',    icon: null },
            { id: 'kit_delivery', label: 'RFID',         icon: <Package size={14} /> },
            { id: 'kit_chequeo',  label: 'Entrega Kits', icon: <Gift size={14} />,    accent: 'amber' },
            { id: 'telemetry',    label: 'Telemetría',   icon: <Radio size={14} />,   accent: 'yellow' },
            { id: 'inscripcion',  label: 'Inscribir',    icon: <UserPlus size={14} /> },
            { id: 'menores',      label: 'Menores',      icon: <Baby size={14} />,    accent: 'yellow' },
            { id: 'teams',        label: 'Escuadrones',  icon: null },
            { id: 'race_config',  label: 'Carrera',      icon: null },
            { id: 'results',      label: 'Resultados',   icon: null },
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? (tab as any).accent === 'amber' ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20'
                    : (tab as any).accent === 'yellow' ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20'
                    : 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                  : 'bg-white/5 hover:bg-white/10 text-gray-400'
              }`}>
              {tab.icon}{tab.label}
            </button>
          ))}
        </div>

        {!raceScope ? (
          <div className="py-20 text-center bg-white/[0.02] rounded-2xl border border-white/5 animate-pulse">
            <p className="text-[10px] font-black tracking-[0.4em] text-cyan-500 uppercase">Sincronizando carrera activa...</p>
          </div>
        ) : (
          <>
            {activeTab === 'overview' && (
              <>
                <TasaConfig scope={raceScope} />
                <section className="rc-summary" style={{ background: isCoroScope(raceScope) ? '#ff909a' : '#69dce5' }}>
                  <h4>Participación · {raceScope.name}</h4>
                  <strong>{totalVerificado ? totalAtletas : `${totalAtletas}+`}</strong>
                  <p>{totalVerificado ? (raceScope.isActive ? 'Carrera activa' : 'Archivo histórico') : 'Total parcial · 3K pendiente de validación'}</p>
                </section>
                <AtletasList key={raceScope.raceId ?? raceScope.name} scope={raceScope} onUpdateCount={updateTotals} />
              </>
             )}
            {activeTab === 'kit_delivery' && <ModuloEntregaKits scope={raceScope} />}
            {activeTab === 'kit_chequeo' && <ModuloChequeoKits scope={raceScope} />}
            {activeTab === 'telemetry' && <TelemetryModule scope={raceScope} />}
            {activeTab === 'inscripcion' && <ModuloInscripcionAdmin scope={raceScope} />}
            {activeTab === 'menores' && <ModuloRepresentantes scope={raceScope} />}
            {activeTab === 'teams' && <EscuadronesList scope={raceScope} />}

            {activeTab === 'race_config' && (
              <div className="space-y-8 animate-in fade-in">
                <section className="bg-black/40 border border-white/10 rounded-2xl p-6">
                  <div className="mb-5">
                    <h2 className="text-xl font-black uppercase italic text-white">Crear / configurar carrera</h2>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">
                      Administración de eventos · {raceScope.name}
                    </p>
                  </div>
                  {React.createElement(RaceForm as React.ComponentType<any>, {
                    scope: raceScope,
                    raceScope,
                    race: raceScope,
                    raceId: raceScope.raceId,
                    raceName: raceScope.name,
                    onCreated: () => window.location.reload(),
                    onRaceCreated: () => window.location.reload(),
                    onSuccess: () => window.location.reload(),
                  })}
                </section>
                <section className="bg-black/40 border border-white/10 rounded-2xl p-6">
                  <div className="mb-5">
                    <h2 className="text-xl font-black uppercase italic text-white">Ruta del evento</h2>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">
                      Configuración de recorrido · {raceScope.name}
                    </p>
                  </div>
                  {React.createElement(RouteConfig as React.ComponentType<any>, {
                    scope: raceScope,
                    raceScope,
                    race: raceScope,
                    raceId: raceScope.raceId,
                    raceName: raceScope.name,
                  })}
                </section>
              </div>
            )}

            {activeTab === 'results' && (
              <section className="animate-in fade-in">
                {React.createElement(ResultsTable as React.ComponentType<any>, {
                  scope: raceScope,
                  raceScope,
                  race: raceScope,
                  raceId: raceScope.raceId,
                  raceName: raceScope.name,
                })}
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}
