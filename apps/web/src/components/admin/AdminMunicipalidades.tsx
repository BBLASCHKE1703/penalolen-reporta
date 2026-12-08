'use client';

import { Building2, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/shared/Button';

export interface MunicipalidadItem {
  id: number;
  slug: string;
  nombre: string;
  comuna: string;
  prefijoFolio: string;
  activa: boolean;
}

export default function AdminMunicipalidades({
  municipalidades,
  actualId,
}: {
  municipalidades: MunicipalidadItem[];
  actualId: number;
}) {
  const router = useRouter();
  const [nombre, setNombre] = useState('');
  const [comuna, setComuna] = useState('');
  const [slug, setSlug] = useState('');
  const [prefijoFolio, setPrefijoFolio] = useState('');
  const [lat, setLat] = useState('-33.4489');
  const [lng, setLng] = useState('-70.6693');
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exito, setExito] = useState<string | null>(null);

  async function crear(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setExito(null);
    setGuardando(true);
    try {
      const res = await fetch('/api/admin/municipalidades', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre,
          comuna,
          slug: slug || comuna.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'),
          prefijoFolio: prefijoFolio.toUpperCase(),
          lat: Number(lat),
          lng: Number(lng),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'No se pudo crear la municipalidad.');
        return;
      }
      setExito(`Municipalidad "${data.municipalidad.nombre}" (${data.municipalidad.prefijoFolio}) registrada.`);
      setNombre('');
      setComuna('');
      setSlug('');
      setPrefijoFolio('');
      router.refresh();
    } catch {
      setError('Error de red al registrar la municipalidad.');
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-3">
        {municipalidades.map((m) => (
          <div
            key={m.id}
            className={`rounded-lg border p-3 text-sm ${
              m.id === actualId ? 'border-navy-600 bg-navy-50/50' : 'border-slate-200 bg-white'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-semibold text-slate-800">
                <Building2 size={15} className="text-navy-700" />
                {m.comuna}
              </span>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-700">
                {m.prefijoFolio}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600">{m.nombre}</p>
            {m.id === actualId && <p className="mt-1 text-[11px] font-medium text-navy-700">Sesión actual</p>}
          </div>
        ))}
      </div>

      <form onSubmit={crear} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
          Registrar nueva municipalidad (Multi-Tenant)
        </p>
        <div className="grid gap-2.5 sm:grid-cols-3">
          <input
            required
            placeholder="Nombre (ej. Municipalidad de Las Condes)"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
          />
          <input
            required
            placeholder="Comuna (ej. Las Condes)"
            value={comuna}
            onChange={(e) => setComuna(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
          />
          <input
            required
            maxLength={4}
            placeholder="Prefijo folio (ej. LCO)"
            value={prefijoFolio}
            onChange={(e) => setPrefijoFolio(e.target.value.toUpperCase())}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm uppercase"
          />
          <input
            placeholder="Slug (ej. las-condes)"
            value={slug}
            onChange={(e) => setSlug(e.target.value.toLowerCase())}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm"
          />
          <input
            required
            placeholder="Latitud centro"
            value={lat}
            onChange={(e) => setLat(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
          />
          <input
            required
            placeholder="Longitud centro"
            value={lng}
            onChange={(e) => setLng(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
          />
        </div>
        {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
        {exito && <p className="mt-2 text-xs text-emerald-700">{exito}</p>}
        <div className="mt-3">
          <Button type="submit" disabled={guardando} size="sm">
            <Plus size={14} /> {guardando ? 'Registrando…' : 'Agregar municipalidad'}
          </Button>
        </div>
      </form>
    </div>
  );
}
