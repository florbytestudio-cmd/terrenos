export default function MapSkeleton() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#0d1b2e',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          padding: '12px 20px',
          backgroundColor: '#1a3a5c',
          borderBottom: '3px solid rgba(255,255,255,0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div style={{ width: 90, height: 34, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.1)' }} />
        <div style={{ width: 1, height: 28, backgroundColor: 'rgba(255,255,255,0.1)' }} />
        <div style={{ width: 180, height: 40, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.08)' }} />
      </div>

      <div
        style={{
          padding: '8px 20px',
          backgroundColor: '#F0EFE9',
          borderBottom: '1px solid rgba(26,58,92,0.1)',
          display: 'flex',
          gap: 20,
        }}
      >
        {[90, 70, 70].map((w, i) => (
          <div key={i} style={{ width: w, height: 18, borderRadius: 4, backgroundColor: 'rgba(26,58,92,0.08)' }} />
        ))}
      </div>

      <div
        style={{
          flex: 1,
          position: 'relative',
          backgroundColor: '#F5F5F0',
          backgroundImage: 'linear-gradient(rgba(26,58,92,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(26,58,92,0.04) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.25) 50%, transparent 100%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.8s infinite',
          }}
        />

        <div style={{ position: 'absolute', top: 60, left: 40, display: 'flex', gap: 120 }}>
          <div style={{ width: 240, height: 320, borderRadius: 4, backgroundColor: 'rgba(26,58,92,0.06)', border: '1px solid rgba(26,58,92,0.1)' }}>
            <div style={{ width: 80, height: 10, margin: '12px auto 0', borderRadius: 4, backgroundColor: 'rgba(26,58,92,0.1)' }} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3, padding: 12, marginTop: 16 }}>
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} style={{ height: 55, borderRadius: 2, backgroundColor: 'rgba(26,58,92,0.07)' }} />
              ))}
            </div>
          </div>
          <div style={{ width: 140, alignSelf: 'stretch', borderRadius: 2, backgroundColor: 'rgba(74,127,181,0.06)' }} />
          <div style={{ width: 390, height: 320, borderRadius: 4, backgroundColor: 'rgba(26,58,92,0.06)', border: '1px solid rgba(26,58,92,0.1)' }}>
            <div style={{ width: 80, height: 10, margin: '12px auto 0', borderRadius: 4, backgroundColor: 'rgba(26,58,92,0.1)' }} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 3, padding: 12, marginTop: 16 }}>
              {Array.from({ length: 15 }, (_, i) => (
                <div key={i} style={{ height: 55, borderRadius: 2, backgroundColor: 'rgba(26,58,92,0.07)' }} />
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: 12,
            color: 'rgba(26,58,92,0.4)',
            fontFamily: 'monospace',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          Cargando mapa...
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }
      `}</style>
    </div>
  );
}
