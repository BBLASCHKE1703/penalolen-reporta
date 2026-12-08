import Marca from '@/components/shared/Marca';
import LoginForm from './LoginForm';

export const metadata = { title: 'Iniciar sesión · MunIA' };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const destino = next && next.startsWith('/') && !next.startsWith('//') ? next : null;
  const modoDemo = process.env.DEMO_MODE === 'true';

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-navy-50 via-slate-50 to-white px-4 py-10">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex justify-center">
          <Marca subtitulo="Plataforma Municipal Inteligente" />
        </div>

        <LoginForm destino={destino} />

        {modoDemo && (
          <details className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600">
            <summary className="cursor-pointer font-semibold text-slate-700">Usuarios demo (Multi-Municipalidad)</summary>
            <p className="mt-2">
              Contraseña de todos: <code className="rounded bg-slate-100 px-1">Demo2026!</code>
            </p>
            <p className="mt-2 font-semibold text-slate-800">Peñalolén (PEN)</p>
            <ul className="mt-1 space-y-0.5">
              <li>Admin: admin@penalolen.demo</li>
              <li>DOM: dom@penalolen.demo · DIDECO: dideco@penalolen.demo</li>
              <li>Encargada: encargada.lafaena@penalolen.demo</li>
            </ul>
            <p className="mt-2 font-semibold text-slate-800">Providencia (PRO)</p>
            <ul className="mt-1 space-y-0.5">
              <li>Admin: admin@providencia.demo · DOM: dom@providencia.demo</li>
              <li>Encargada: encargada@providencia.demo</li>
            </ul>
            <p className="mt-2 font-semibold text-slate-800">Ñuñoa (NUN)</p>
            <ul className="mt-1 space-y-0.5">
              <li>Admin: admin@nunoa.demo · DOM: dom@nunoa.demo</li>
              <li>Encargado: encargado@nunoa.demo</li>
            </ul>
          </details>
        )}
      </div>
    </main>
  );
}
