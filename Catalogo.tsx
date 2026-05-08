import { FileText, CreditCard, MessageCircle, TrendingUp } from 'lucide-react';
import { DEVELOPMENTS, STATUS_CONFIG } from './data/developments';
import DevelopmentCard from './components/DevelopmentCard';
import TerrenosForm from '@/app/components/TerrenosForm';

export default function TerrenosCatalogo() {
  const totalLots = DEVELOPMENTS.reduce((s, d) => s + d.lots.length, 0);
  const availableLots = DEVELOPMENTS.reduce(
    (s, d) => s + d.lots.filter((l) => l.status === 'available').length,
    0
  );

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#0c1209',
      }}
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
          padding: '14px 40px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          backgroundColor: 'rgba(12,18,9,0.95)',
          backdropFilter: 'blur(12px)',
          position: 'sticky',
          top: 0,
          zIndex: 30,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #2e6e42, #72b890)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16,
            }}
          >
            🏡
          </div>
          <div>
            <p
              style={{
                fontFamily: 'monospace',
                fontWeight: 900,
                textTransform: 'uppercase',
                fontSize: 8,
                color: '#72b890',
                letterSpacing: '0.38em',
                lineHeight: 1,
              }}
            >
              Florbyte Studio
            </p>
            <h1 style={{ fontSize: 16, fontWeight: 800, color: '#eaf5ec', letterSpacing: '-0.01em', lineHeight: 1 }}>
              Terrenos
            </h1>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 20,
              backgroundColor: `${STATUS_CONFIG.available.dot}22`,
              border: `1px solid ${STATUS_CONFIG.available.dot}44`,
            }}
          >
            <div style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: STATUS_CONFIG.available.dot }} />
            <span style={{ fontSize: 12, color: STATUS_CONFIG.available.text, fontWeight: 600 }}>
              {availableLots} lotes disponibles
            </span>
          </div>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '72px 24px 60px',
          background: 'linear-gradient(180deg, #111a0d 0%, #0c1209 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            backgroundImage: 'linear-gradient(rgba(74,140,90,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(74,140,90,0.07) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Radial glow — verde */}
        <div
          style={{
            position: 'absolute',
            pointerEvents: 'none',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 600,
            height: 400,
            background: 'radial-gradient(ellipse, rgba(74,140,90,0.13) 0%, transparent 70%)',
          }}
        />
        {/* Radial glow — marrón */}
        <div
          style={{
            position: 'absolute',
            pointerEvents: 'none',
            bottom: 0,
            right: '15%',
            width: 320,
            height: 280,
            background: 'radial-gradient(ellipse, rgba(168,130,60,0.07) 0%, transparent 70%)',
          }}
        />

        <div style={{ position: 'relative', maxWidth: 660 }}>
          <p
            style={{
              fontFamily: 'monospace',
              textTransform: 'uppercase',
              fontSize: 10,
              color: '#72b890',
              letterSpacing: '0.42em',
              marginBottom: 16,
            }}
          >
            Desarrollos Inmobiliarios Premium
          </p>
          <h2
            style={{
              fontSize: 46,
              fontWeight: 900,
              color: '#fff',
              letterSpacing: '-0.025em',
              lineHeight: 1.08,
              marginBottom: 18,
            }}
          >
            Encuentra tu{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #72b890, #a0d4b8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              terreno ideal
            </span>
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.55)', lineHeight: 1.65, marginBottom: 36 }}>
            Lotes residenciales en las mejores ubicaciones de Chihuahua.
            Escrituración inmediata, financiamiento disponible.
          </p>

          {/* Stats row */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 32,
              padding: '18px 32px',
              borderRadius: 16,
              backgroundColor: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            {[
              { value: DEVELOPMENTS.length,  label: 'Desarrollos' },
              { value: totalLots,            label: 'Lotes totales' },
              { value: availableLots,        label: 'Disponibles' },
            ].map(({ value, label }) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <span style={{ fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>
                  {value}
                </span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.06em' }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About / Company Info ───────────────────────────────── */}
      <section
        style={{
          backgroundColor: '#101a0d',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          padding: '72px 40px',
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            display: 'flex',
            gap: 64,
            flexWrap: 'wrap',
            alignItems: 'flex-start',
          }}
        >
          {/* Left: description + stats + CTA */}
          <div style={{ flex: '1 1 300px' }}>
            <p
              style={{
                fontFamily: 'monospace',
                textTransform: 'uppercase',
                fontSize: 9,
                color: '#72b890',
                letterSpacing: '0.38em',
                marginBottom: 16,
              }}
            >
              Quiénes Somos
            </p>
            <h3
              style={{
                fontSize: 30,
                fontWeight: 800,
                color: '#fff',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                marginBottom: 18,
              }}
            >
              Tu aliado en bienes raíces
            </h3>
            <p
              style={{
                fontSize: 15,
                color: 'rgba(255,255,255,0.55)',
                lineHeight: 1.75,
                marginBottom: 32,
              }}
            >
              Somos una empresa chihuahuense con más de 10 años de experiencia en el
              desarrollo y comercialización de terrenos residenciales. Nos comprometemos
              a ofrecerte seguridad jurídica, precios accesibles y un proceso de compra
              claro y transparente desde el primer contacto hasta la entrega de tu
              escritura.
            </p>

            {/* Trust numbers */}
            <div style={{ display: 'flex', gap: 32, marginBottom: 36, flexWrap: 'wrap' }}>
              {[
                { value: '10+', label: 'Años de experiencia', color: '#72b890' },
                { value: '200+', label: 'Familias atendidas',  color: '#c8a040' },
                { value: '3',   label: 'Desarrollos activos',  color: '#72b890' },
              ].map(({ value, label, color }) => (
                <div key={label}>
                  <p style={{ fontSize: 28, fontWeight: 800, color, lineHeight: 1, marginBottom: 4 }}>
                    {value}
                  </p>
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.38)', letterSpacing: '0.06em' }}>
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/525660012374?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20terrenos."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                padding: '13px 24px',
                borderRadius: 12,
                background: 'linear-gradient(135deg, #25d366, #128c7e)',
                color: '#fff',
                fontWeight: 700,
                fontSize: 14,
                textDecoration: 'none',
                boxShadow: '0 4px 20px rgba(37,211,102,0.28)',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Contáctanos por WhatsApp
            </a>
          </div>

          {/* Right: value pillars */}
          <div
            style={{
              flex: '1 1 360px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 14,
            }}
          >
            {[
              {
                Icon: FileText,
                title: 'Escrituración garantizada',
                body: 'Proceso legal seguro con notaría y documentación completa en cada venta.',
                accent: '#72b890',
                bg: 'rgba(90,160,110,0.1)',
              },
              {
                Icon: CreditCard,
                title: 'Financiamiento flexible',
                body: 'Planes de pago adaptados a tu presupuesto, sin trámites bancarios complejos.',
                accent: '#c8a040',
                bg: 'rgba(168,130,60,0.1)',
              },
              {
                Icon: MessageCircle,
                title: 'Asesoría personalizada',
                body: 'Un asesor dedicado te acompaña en cada etapa hasta recibir tu escritura.',
                accent: '#72b890',
                bg: 'rgba(90,160,110,0.1)',
              },
              {
                Icon: TrendingUp,
                title: 'Alta plusvalía',
                body: 'Ubicaciones estratégicas con crecimiento sostenido y acceso a todos los servicios.',
                accent: '#c8a040',
                bg: 'rgba(168,130,60,0.1)',
              },
            ].map(({ Icon, title, body, accent, bg }) => (
              <div
                key={title}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  padding: '22px 20px',
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 10,
                    background: bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: accent,
                    marginBottom: 14,
                  }}
                >
                  <Icon size={20} />
                </div>
                <h4 style={{ fontSize: 13, fontWeight: 700, color: '#eaf5ec', marginBottom: 6, lineHeight: 1.3 }}>
                  {title}
                </h4>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.42)', lineHeight: 1.65 }}>
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Catalog ────────────────────────────────────────────── */}
      <main style={{ flex: 1, padding: '48px 40px 64px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <div style={{ marginBottom: 36 }}>
          <p
            style={{
              fontFamily: 'monospace',
              textTransform: 'uppercase',
              fontSize: 9,
              color: '#52a872',
              letterSpacing: '0.35em',
              marginBottom: 8,
            }}
          >
            Nuestros Desarrollos
          </p>
          <h3 style={{ fontSize: 24, fontWeight: 800, color: '#eaf5ec', letterSpacing: '-0.015em' }}>
            Destacados del mes
          </h3>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 28,
          }}
        >
          {DEVELOPMENTS.map((dev, i) => (
            <DevelopmentCard key={dev.slug} development={dev} index={i} />
          ))}
        </div>
      </main>

      {/* ── Contact Form ───────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: '#0e1a0b',
          borderTop: '1px solid rgba(114,184,144,0.12)',
          padding: '80px 40px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ambient glow */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            right: '10%',
            width: 400,
            height: 300,
            background: 'radial-gradient(ellipse, rgba(114,184,144,0.07) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '5%',
            width: 300,
            height: 250,
            background: 'radial-gradient(ellipse, rgba(168,130,60,0.05) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          {/* Section header */}
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <p
              style={{
                fontFamily: 'monospace',
                textTransform: 'uppercase',
                fontSize: 9,
                color: '#72b890',
                letterSpacing: '0.42em',
                marginBottom: 14,
              }}
            >
              Consulta Directa
            </p>
            <h3
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: '#fff',
                letterSpacing: '-0.025em',
                lineHeight: 1.1,
                marginBottom: 14,
              }}
            >
              ¿Te interesa algún{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #72b890, #a0d4b8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                desarrollo?
              </span>
            </h3>
            <p
              style={{
                fontSize: 15,
                color: 'rgba(255,255,255,0.48)',
                lineHeight: 1.75,
                maxWidth: 520,
                margin: '0 auto',
              }}
            >
              Recibe información personalizada sobre disponibilidad de lotes,
              precios y condiciones de financiamiento. Sin intermediarios,
              respuesta directa del equipo.
            </p>
          </div>

          {/* Form — max width centrado */}
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <TerrenosForm />
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer
        style={{
          flexShrink: 0,
          textAlign: 'center',
          fontFamily: 'monospace',
          padding: '20px 40px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          fontSize: 10,
          color: 'rgba(255,255,255,0.2)',
          letterSpacing: '0.14em',
        }}
      >
        FLORBYTE STUDIO · TERRENOS · 2026
      </footer>
    </div>
  );
}