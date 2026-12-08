/**
 * Sesión del usuario en el servidor (Server Components y Route Handlers).
 * Incluye el contexto de municipalidad (tenant) para garantizar aislamiento de datos.
 */
import 'server-only';
import { eq } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { db } from '@/db';
import type { LatLng } from '@/db/geo';
import { municipalidades, territorios, usuarios, type Rol, type Unidad } from '@/db/schema';
import { puede, rutaInicio, type Accion } from '@/domain/permisos';
import { errores } from '@/server/api';
import { SESSION_COOKIE, verificarSesion } from './jwt';

export interface UsuarioSesion {
  id: string;
  nombre: string;
  email: string;
  rol: Rol;
  unidad: Unidad | null;
  territorioId: number | null;
  territorioNombre: string | null;
  municipalidadId: number;
  municipalidadNombre: string;
  municipalidadComuna: string;
  municipalidadPrefijo: string;
  municipalidadCentro: LatLng | null;
  debeCambiarPassword: boolean;
}

/** Usuario autenticado y activo (junto con su municipalidad activa), o null. */
export async function obtenerUsuarioActual(): Promise<UsuarioSesion | null> {
  const store = await cookies();
  const claims = await verificarSesion(store.get(SESSION_COOKIE)?.value);
  if (!claims) return null;

  const [fila] = await db
    .select({
      id: usuarios.id,
      nombre: usuarios.nombre,
      email: usuarios.email,
      rol: usuarios.rol,
      unidad: usuarios.unidad,
      activo: usuarios.activo,
      debeCambiarPassword: usuarios.debeCambiarPassword,
      territorioId: usuarios.territorioId,
      territorioNombre: territorios.nombre,
      municipalidadId: municipalidades.id,
      municipalidadNombre: municipalidades.nombre,
      municipalidadComuna: municipalidades.comuna,
      municipalidadPrefijo: municipalidades.prefijoFolio,
      municipalidadCentro: municipalidades.centro,
      municipalidadActiva: municipalidades.activa,
    })
    .from(usuarios)
    .innerJoin(municipalidades, eq(municipalidades.id, usuarios.municipalidadId))
    .leftJoin(territorios, eq(territorios.id, usuarios.territorioId))
    .where(eq(usuarios.id, claims.sub))
    .limit(1);

  if (!fila || !fila.activo || !fila.municipalidadActiva) return null;
  return {
    id: fila.id,
    nombre: fila.nombre,
    email: fila.email,
    rol: fila.rol,
    unidad: fila.unidad,
    territorioId: fila.territorioId,
    territorioNombre: fila.territorioNombre,
    municipalidadId: fila.municipalidadId,
    municipalidadNombre: fila.municipalidadNombre,
    municipalidadComuna: fila.municipalidadComuna,
    municipalidadPrefijo: fila.municipalidadPrefijo,
    municipalidadCentro: fila.municipalidadCentro,
    debeCambiarPassword: fila.debeCambiarPassword,
  };
}

/** Para Route Handlers: exige sesión y, opcionalmente, un permiso. Lanza 401/403. */
export async function requerirUsuarioApi(accion?: Accion): Promise<UsuarioSesion> {
  const usuario = await obtenerUsuarioActual();
  if (!usuario) throw errores.noAutenticado();
  if (accion && !puede(usuario.rol, accion)) throw errores.prohibido();
  return usuario;
}

/** Para páginas y layouts: exige sesión y uno de los roles; si no, redirige. */
export async function requerirUsuarioPagina(roles: readonly Rol[], desde?: string): Promise<UsuarioSesion> {
  const usuario = await obtenerUsuarioActual();
  if (!usuario) {
    redirect(desde ? `/api/auth/logout?next=${encodeURIComponent(desde)}` : '/api/auth/logout');
  }
  if (usuario.debeCambiarPassword) redirect('/cambiar-clave');
  if (!roles.includes(usuario.rol)) {
    redirect(rutaInicio(usuario.rol));
  }
  return usuario;
}
