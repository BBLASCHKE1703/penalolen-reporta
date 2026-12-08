import { asc } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { db } from '@/db';
import { municipalidades } from '@/db/schema';
import { MunicipalidadSchema } from '@/domain/admin';
import { crearMunicipalidad } from '@/server/admin';
import { conErrores, leerJson } from '@/server/api';
import { requerirUsuarioApi } from '@/server/auth/session';

/** GET /api/admin/municipalidades — lista las municipalidades registradas en MunIA. */
export const GET = conErrores(async () => {
  await requerirUsuarioApi('admin:gestionar');
  const items = await db.select().from(municipalidades).orderBy(asc(municipalidades.nombre));
  return NextResponse.json({ municipalidades: items });
});

/** POST /api/admin/municipalidades — registra una nueva municipalidad (tenant). */
export const POST = conErrores(async (req: Request) => {
  await requerirUsuarioApi('admin:gestionar');
  const input = MunicipalidadSchema.parse(await leerJson(req));
  const creada = await crearMunicipalidad(db, input);
  return NextResponse.json({ municipalidad: creada }, { status: 201 });
});
