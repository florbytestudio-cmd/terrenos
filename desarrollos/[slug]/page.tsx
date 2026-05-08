import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, MapPin, Building2 } from 'lucide-react';
import { DEVELOPMENTS } from '@/app/terrenos/data/developments';
import InteractiveMap from '@/app/terrenos/components/InteractiveMap';
import MapSkeleton from './loading';

async function DetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dev = DEVELOPMENTS.find((d) => d.slug === slug);
  if (!dev) notFound();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
          padding: '12px 20px',
          backgroundColor: dev.accentColor,
          borderBottom: '3px solid rgba(255,255,255,0.15)',
          boxShadow: '0 2px 20px rgba(0,0,0,0.3)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Link
            href="/terrenos"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none',
              fontSize: 13,
              fontWeight: 600,
              padding: '6px 10px',
              borderRadius: 10,
              backgroundColor: 'rgba(0,0,0,0.2)',
              border: '1px solid rgba(255,255,255,0.1)',
              transition: 'all 0.15s',
            }}
          >
            <ChevronLeft size={15} />
            Catálogo
          </Link>

          <div style={{ width: 1, height: 28, backgroundColor: 'rgba(255,255,255,0.15)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Building2 size={16} style={{ color: 'rgba(255,255,255,0.65)' }} />
            <div>
              <p style={{ fontFamily: 'monospace', textTransform: 'uppercase', fontSize: 8, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.3em', lineHeight: 1 }}>
                {dev.subtitle}
              </p>
              <h1 style={{ fontSize: 18, fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>
                {dev.name}
              </h1>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <MapPin size={13} style={{ color: 'rgba(255,255,255,0.55)' }} />
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>{dev.location}</span>
        </div>
      </header>

      <div style={{ flex: 1, position: 'relative', minHeight: 0 }}>
        <InteractiveMap development={dev} />
      </div>
    </div>
  );
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Suspense fallback={<MapSkeleton />}>
        <DetailContent params={params} />
      </Suspense>
    </div>
  );
}