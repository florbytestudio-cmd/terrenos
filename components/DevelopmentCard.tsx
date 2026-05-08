'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight, Home } from 'lucide-react';
import type { Development } from '../data/developments';
import { STATUS_CONFIG } from '../data/developments';

interface Props {
  development: Development;
  index: number;
}

function MiniMapSVG({ gradient }: { gradient: [string, string] }) {
  return (
    <svg
      viewBox="0 0 240 140"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18 }}
      aria-hidden
    >
      <rect x="8"   y="8"   width="70"  height="52" rx="2" fill="white" />
      <rect x="8"   y="64"  width="70"  height="34" rx="2" fill="white" />
      <rect x="82"  y="8"   width="34"  height="90" rx="2" fill="white" />
      <rect x="120" y="8"   width="54"  height="42" rx="2" fill="white" />
      <rect x="178" y="8"   width="54"  height="42" rx="2" fill="white" />
      <rect x="120" y="54"  width="54"  height="44" rx="2" fill="white" />
      <rect x="178" y="54"  width="54"  height="44" rx="2" fill="white" />
      <rect x="120" y="102" width="112" height="28" rx="1" fill="white" />
      <line x1="0" y1="112" x2="240" y2="112" stroke="white" strokeWidth="8" opacity="0.4" />
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={i * 18 + 2} y="116" width="10" height="3" rx="1" fill="white" opacity="0.3" />
      ))}
      <circle cx="100" cy="70" r="18" fill="none" stroke="white" strokeWidth="1.5" opacity="0.5" />
      <circle cx="100" cy="70" r="8"  fill="white" opacity="0.3" />
    </svg>
  );
}

export default function DevelopmentCard({ development: dev, index }: Props) {
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);

  const available = dev.lots.filter((l) => l.status === 'available').length;

  async function handleClick() {
    setIsExiting(true);
    await new Promise((r) => setTimeout(r, 220));
    router.push(`/terrenos/desarrollos/${dev.slug}`);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={!isExiting ? { y: -8 } : undefined}
      animate={isExiting ? { scale: 1.04, opacity: 0 } : { scale: 1, opacity: 1 }}
      style={{
        borderRadius: 20,
        boxShadow: '0 4px 24px rgba(0,0,0,0.25)',
        overflow: 'hidden',
        cursor: 'pointer',
        backgroundColor: '#fff',
      }}
      onClick={handleClick}
    >
      {/* ── Card image / header ────────────────────────────────── */}
      <div
        style={{
          position: 'relative',
          height: 200,
          background: `linear-gradient(135deg, ${dev.cardGradient[0]} 0%, ${dev.cardGradient[1]} 100%)`,
          overflow: 'hidden',
        }}
      >
        <MiniMapSVG gradient={dev.cardGradient} />

        {/* Blueprint grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Name overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: 20,
          }}
        >
          <p
            style={{
              fontFamily: 'monospace',
              textTransform: 'uppercase',
              fontSize: 9,
              color: 'rgba(255,255,255,0.55)',
              letterSpacing: '0.38em',
              marginBottom: 4,
            }}
          >
            Florbyte Terrenos
          </p>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>
            {dev.name}
          </h2>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>
            {dev.subtitle}
          </p>
        </div>

        {/* Available badge */}
        <div
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.35)',
            backdropFilter: 'blur(8px)',
            borderRadius: 20,
            padding: '4px 10px',
            gap: 5,
            border: '1px solid rgba(255,255,255,0.15)',
          }}
        >
          <div style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: STATUS_CONFIG.available.dot, flexShrink: 0 }} />
          <span style={{ fontSize: 10, color: '#fff', fontWeight: 600 }}>{available} disponibles</span>
        </div>
      </div>

      {/* ── Card body ─────────────────────────────────────────── */}
      <div style={{ padding: '20px 22px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 10 }}>
          <MapPin size={13} style={{ color: '#999', flexShrink: 0 }} />
          <span style={{ fontSize: 12, color: '#888' }}>{dev.location}</span>
        </div>

        <p style={{ fontSize: 13, color: '#555', lineHeight: 1.55, marginBottom: 16 }}>
          {dev.description}
        </p>

        {/* Lot status counts */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
          {(['available', 'reserved', 'sold'] as const).map((s) => {
            const cnt = dev.lots.filter((l) => l.status === s).length;
            return (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: STATUS_CONFIG[s].dot }} />
                <span style={{ fontSize: 11, color: '#777' }}>
                  <strong style={{ color: '#333' }}>{cnt}</strong> {STATUS_CONFIG[s].label.toLowerCase()}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ height: 1, backgroundColor: '#f0f0f0', marginBottom: 16 }} />

        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 18 }}>
          <div>
            <p style={{ fontSize: 10, color: '#aaa', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>
              Desde
            </p>
            <p style={{ fontSize: 22, fontWeight: 800, color: dev.accentColor, lineHeight: 1 }}>
              {dev.priceRange.split('–')[0].trim()}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Home size={13} style={{ color: '#bbb' }} />
            <span style={{ fontSize: 11, color: '#bbb' }}>{dev.lots.length} lotes</span>
          </div>
        </div>

        {/* CTA */}
        <button
          style={{
            width: '100%',
            padding: '13px 0',
            borderRadius: 12,
            background: `linear-gradient(135deg, ${dev.cardGradient[0]}, ${dev.cardGradient[1]})`,
            color: '#fff',
            fontWeight: 700,
            fontSize: 14,
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            boxShadow: `0 4px 16px ${dev.accentColor}44`,
          }}
        >
          Ver Disponibilidad
          <ArrowRight size={16} />
        </button>
      </div>
    </motion.article>
  );
}