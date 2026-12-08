/**
 * Folio legible multi-municipalidad de un reporte: ej. PEN-2026-00042, PRO-2026-00001.
 * El correlativo se reinicia cada año por municipalidad y se obtiene de forma atómica
 * en la BD (tabla folio_contadores).
 */
export const FOLIO_PREFIJO = 'MUN';
export const FOLIO_DIGITOS = 5;
export const FOLIO_PREFIJO_REGEX = /^[A-Z]{2,4}$/;
export const FOLIO_REGEX = /^([A-Z]{2,4})-(\d{4})-(\d{5,})$/;

export function formatFolio(anio: number, correlativo: number, prefijo: string = FOLIO_PREFIJO): string {
  const pref = prefijo.trim().toUpperCase();
  if (!FOLIO_PREFIJO_REGEX.test(pref)) {
    throw new Error(`Prefijo inválido para folio: ${prefijo}`);
  }
  if (!Number.isInteger(anio) || anio < 2000 || anio > 9999) {
    throw new Error(`Año inválido para folio: ${anio}`);
  }
  if (!Number.isInteger(correlativo) || correlativo < 1) {
    throw new Error(`Correlativo inválido para folio: ${correlativo}`);
  }
  return `${pref}-${anio}-${String(correlativo).padStart(FOLIO_DIGITOS, '0')}`;
}

export function parseFolio(folio: string): { prefijo: string; anio: number; correlativo: number } | null {
  const m = FOLIO_REGEX.exec(folio.trim().toUpperCase());
  if (!m) return null;
  return { prefijo: m[1], anio: Number(m[2]), correlativo: Number(m[3]) };
}

/** Año del folio según la hora de Chile (un reporte del 31/12 a las 23:30 es de ese año). */
export function anioFolio(fecha: Date = new Date()): number {
  const anio = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Santiago', year: 'numeric' }).format(fecha);
  return Number(anio);
}
