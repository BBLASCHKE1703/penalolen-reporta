/**
 * Datos de ejemplo Multi-Tenant (MunIA).
 * Carga 3 municipalidades chilenas reales (Peñalolén, Providencia y Ñuñoa) con
 * sus propios territorios, prefijos de folio y usuarios aislados por tenant.
 */
import type { Rol, Unidad } from '../src/db/schema';

export const MUNICIPALIDADES: Array<{
  slug: string;
  nombre: string;
  comuna: string;
  prefijoFolio: string;
  lat: number;
  lng: number;
}> = [
  {
    slug: 'penalolen',
    nombre: 'Municipalidad de Peñalolén',
    comuna: 'Peñalolén',
    prefijoFolio: 'PEN',
    lat: -33.486,
    lng: -70.562,
  },
  {
    slug: 'providencia',
    nombre: 'Municipalidad de Providencia',
    comuna: 'Providencia',
    prefijoFolio: 'PRO',
    lat: -33.4314,
    lng: -70.6093,
  },
  {
    slug: 'nunoa',
    nombre: 'Municipalidad de Ñuñoa',
    comuna: 'Ñuñoa',
    prefijoFolio: 'NUN',
    lat: -33.4569,
    lng: -70.5975,
  },
];

export const TERRITORIOS: Array<{ municipalidadSlug: string; nombre: string; lat: number; lng: number }> = [
  // Peñalolén
  { municipalidadSlug: 'penalolen', nombre: 'Lo Hermida', lat: -33.4745, lng: -70.5655 },
  { municipalidadSlug: 'penalolen', nombre: 'La Faena', lat: -33.4815, lng: -70.579 },
  { municipalidadSlug: 'penalolen', nombre: 'San Luis', lat: -33.4925, lng: -70.5705 },
  { municipalidadSlug: 'penalolen', nombre: 'Peñalolén Alto', lat: -33.487, lng: -70.542 },
  { municipalidadSlug: 'penalolen', nombre: 'Nuevo Peñalolén', lat: -33.5025, lng: -70.553 },
  // Providencia
  { municipalidadSlug: 'providencia', nombre: 'Pedro de Valdivia', lat: -33.4285, lng: -70.6115 },
  { municipalidadSlug: 'providencia', nombre: 'Barrio Italia', lat: -33.4445, lng: -70.625 },
  { municipalidadSlug: 'providencia', nombre: 'Bellavista', lat: -33.433, lng: -70.634 },
  // Ñuñoa
  { municipalidadSlug: 'nunoa', nombre: 'Plaza Ñuñoa', lat: -33.4545, lng: -70.5925 },
  { municipalidadSlug: 'nunoa', nombre: 'Villa Frei', lat: -33.462, lng: -70.581 },
  { municipalidadSlug: 'nunoa', nombre: 'Irarrázaval', lat: -33.4535, lng: -70.612 },
];

export const CATEGORIAS: Array<{
  nombre: string;
  slug: string;
  usaIa: boolean;
  radioDuplicadoM: number;
  unidadResponsable: Unidad;
  color: string;
}> = [
  { nombre: 'Bache', slug: 'bache', usaIa: true, radioDuplicadoM: 15, unidadResponsable: 'DOM', color: '#dc2626' },
  {
    nombre: 'Luminaria en falla',
    slug: 'luminaria',
    usaIa: false,
    radioDuplicadoM: 25,
    unidadResponsable: 'DOM',
    color: '#f59e0b',
  },
  {
    nombre: 'Poda de arbolado',
    slug: 'poda',
    usaIa: false,
    radioDuplicadoM: 20,
    unidadResponsable: 'DOM',
    color: '#16a34a',
  },
  {
    nombre: 'Retiro de escombros',
    slug: 'escombros',
    usaIa: false,
    radioDuplicadoM: 20,
    unidadResponsable: 'DIDECO',
    color: '#92400e',
  },
  {
    nombre: 'Tendido eléctrico',
    slug: 'tendido',
    usaIa: false,
    radioDuplicadoM: 30,
    unidadResponsable: 'DOM',
    color: '#7c3aed',
  },
  { nombre: 'Otro', slug: 'otro', usaIa: false, radioDuplicadoM: 15, unidadResponsable: 'DIDECO', color: '#64748b' },
];

/** Usuarios demo multi-municipalidad (nombres ficticios). */
export const USUARIOS: Array<{
  municipalidadSlug: string;
  nombre: string;
  email: string;
  rol: Rol;
  unidad?: Unidad;
  territorio?: string;
}> = [
  // Municipalidad de Peñalolén
  { municipalidadSlug: 'penalolen', nombre: 'Admin Peñalolén', email: 'admin@penalolen.demo', rol: 'admin' },
  { municipalidadSlug: 'penalolen', nombre: 'Carolina Fuentes (DOM)', email: 'dom@penalolen.demo', rol: 'funcionario', unidad: 'DOM' },
  { municipalidadSlug: 'penalolen', nombre: 'Rodrigo Pizarro (DIDECO)', email: 'dideco@penalolen.demo', rol: 'funcionario', unidad: 'DIDECO' },
  { municipalidadSlug: 'penalolen', nombre: 'Marta Rojas', email: 'encargada.lafaena@penalolen.demo', rol: 'encargado', territorio: 'La Faena' },
  { municipalidadSlug: 'penalolen', nombre: 'Luis Contreras', email: 'encargado.lohermida@penalolen.demo', rol: 'encargado', territorio: 'Lo Hermida' },
  { municipalidadSlug: 'penalolen', nombre: 'Ana Muñoz', email: 'encargada.sanluis@penalolen.demo', rol: 'encargado', territorio: 'San Luis' },
  // Municipalidad de Providencia
  { municipalidadSlug: 'providencia', nombre: 'Admin Providencia', email: 'admin@providencia.demo', rol: 'admin' },
  { municipalidadSlug: 'providencia', nombre: 'Javiera Morales (DOM)', email: 'dom@providencia.demo', rol: 'funcionario', unidad: 'DOM' },
  { municipalidadSlug: 'providencia', nombre: 'Camila Soto', email: 'encargada@providencia.demo', rol: 'encargado', territorio: 'Barrio Italia' },
  // Municipalidad de Ñuñoa
  { municipalidadSlug: 'nunoa', nombre: 'Admin Ñuñoa', email: 'admin@nunoa.demo', rol: 'admin' },
  { municipalidadSlug: 'nunoa', nombre: 'Matías Herrera (DOM)', email: 'dom@nunoa.demo', rol: 'funcionario', unidad: 'DOM' },
  { municipalidadSlug: 'nunoa', nombre: 'Pedro Riquelme', email: 'encargado@nunoa.demo', rol: 'encargado', territorio: 'Plaza Ñuñoa' },
];
