/**
 * Carga los datos de ejemplo Multi-Tenant (MunIA).
 * Uso: npm run db:seed (o `npm run db:seed -- --reset-usuarios`)
 */
import 'dotenv/config';
import { eq } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from '../src/db/schema';
import { hashPassword } from '../src/server/auth/password';
import { CATEGORIAS, MUNICIPALIDADES, TERRITORIOS, USUARIOS } from './seed-data';

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('Falta DATABASE_URL');
  const password = process.env.SEED_PASSWORD || 'Demo2026!';
  const resetear = process.argv.includes('--reset-usuarios');

  const pool = new Pool({ connectionString, max: 1 });
  const db = drizzle(pool, { schema });

  try {
    // Configuración global (una sola fila)
    await db
      .insert(schema.configuracion)
      .values({ id: 1, umbralMedia: 8, umbralCritica: 20, umbralAlertaRespaldos: 10, visionTimeoutMs: 10000 })
      .onConflictDoNothing();

    // 1. Municipalidades (tenants)
    for (const m of MUNICIPALIDADES) {
      await db
        .insert(schema.municipalidades)
        .values({
          slug: m.slug,
          nombre: m.nombre,
          comuna: m.comuna,
          prefijoFolio: m.prefijoFolio,
          centro: { lat: m.lat, lng: m.lng },
          activa: true,
        })
        .onConflictDoUpdate({
          target: schema.municipalidades.slug,
          set: { nombre: m.nombre, comuna: m.comuna, prefijoFolio: m.prefijoFolio, centro: { lat: m.lat, lng: m.lng } },
        });
    }
    const munis = await db.select().from(schema.municipalidades);
    const idMuni = new Map(munis.map((m) => [m.slug, m.id]));

    // 2. Territorios por municipalidad
    for (const t of TERRITORIOS) {
      const municipalidadId = idMuni.get(t.municipalidadSlug);
      if (!municipalidadId) throw new Error(`Municipalidad no encontrada: ${t.municipalidadSlug}`);
      await db
        .insert(schema.territorios)
        .values({ municipalidadId, nombre: t.nombre, centroide: { lat: t.lat, lng: t.lng } })
        .onConflictDoUpdate({
          target: [schema.territorios.municipalidadId, schema.territorios.nombre],
          set: { centroide: { lat: t.lat, lng: t.lng } },
        });
    }
    const territorios = await db.select().from(schema.territorios);
    const idTerritorio = new Map(territorios.map((t) => [`${t.municipalidadId}:${t.nombre}`, t.id]));

    // 3. Categorías compartidas
    for (const c of CATEGORIAS) {
      await db
        .insert(schema.categorias)
        .values(c)
        .onConflictDoUpdate({
          target: schema.categorias.slug,
          set: {
            nombre: c.nombre,
            usaIa: c.usaIa,
            radioDuplicadoM: c.radioDuplicadoM,
            unidadResponsable: c.unidadResponsable,
            color: c.color,
          },
        });
    }

    // 4. Usuarios por municipalidad
    const passwordHash = await hashPassword(password);
    for (const u of USUARIOS) {
      const municipalidadId = idMuni.get(u.municipalidadSlug);
      if (!municipalidadId) throw new Error(`Municipalidad no encontrada: ${u.municipalidadSlug}`);
      const territorioId = u.territorio ? idTerritorio.get(`${municipalidadId}:${u.territorio}`) : undefined;
      if (u.territorio && !territorioId) throw new Error(`Territorio no encontrado: ${u.territorio} (${u.municipalidadSlug})`);
      const valores = {
        municipalidadId,
        nombre: u.nombre,
        email: u.email,
        passwordHash,
        rol: u.rol,
        unidad: u.unidad ?? null,
        territorioId: territorioId ?? null,
        activo: true,
      };
      const existe = await db
        .select({ id: schema.usuarios.id })
        .from(schema.usuarios)
        .where(eq(schema.usuarios.email, u.email));
      if (existe.length === 0) {
        await db.insert(schema.usuarios).values(valores);
      } else if (resetear) {
        await db.update(schema.usuarios).set(valores).where(eq(schema.usuarios.email, u.email));
      }
    }

    console.log('\n[db:seed] Datos Multi-Tenant de MunIA cargados.');
    console.log(`  ${MUNICIPALIDADES.length} municipalidades · ${TERRITORIOS.length} territorios · ${CATEGORIAS.length} categorías · ${USUARIOS.length} usuarios\n`);
    for (const u of USUARIOS) {
      console.log(`   - [${u.municipalidadSlug.padEnd(11)}] ${u.rol.padEnd(11)} ${u.email}`);
    }
    console.log('');
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error('[db:seed] Error:', err);
  process.exit(1);
});
