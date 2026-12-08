import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MunIA · Plataforma Municipal Inteligente',
  description:
    'Plataforma SaaS Multi-Tenant y Multi-Cloud para que cualquier municipalidad registre, priorice y gestione incidencias del espacio público con IA.',
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1e3a8a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="font-sans bg-slate-50 text-slate-800 antialiased">{children}</body>
    </html>
  );
}
