import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Terrenos | Florbyte Studio',
  description:
    'Lotes residenciales en las mejores ubicaciones de Chihuahua. Escrituración inmediata, financiamiento disponible.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
