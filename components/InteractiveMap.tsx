'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Phone, ChevronLeft, ZoomIn } from 'lucide-react';
import type { Development, LotData, LotStatus } from '../data/developments';
import { formatMXN, STATUS_CONFIG } from '../data/developments';

const BLOCK_OFFSET = {
  A: { x: 30,  y: 50 },
  B: { x: 415, y: 50 },
} as const;

const CW = 75, CH = 60, GAP = 3;

function lotRect(lot: LotData) {
  const [c1, c2] = lot.gridColumn.split('/').map(Number);
  const [r1, r2] = lot.gridRow.split('/').map(Number);
  const { x: ox, y: oy } = BLOCK_OFFSET[lot.block];
  return {
    x: ox + (c1 - 1) * (CW + GAP),
    y: oy + (r1 - 1) * (CH + GAP),
    w: (c2 - c1) * (CW + GAP) - GAP,
    h: (r2 - r1) * (CH + GAP) - GAP,
  };
}

const SECTIONS = {
  A: {
    bounds: { x: 20, y: 36, w: 252, h: 340 },
    zoom: { scale: 2.0, tx: 130, ty: -162 },
  },
  B: {
    bounds: { x: 405, y: 36, w: 418, h: 340 },
    zoom: { scale: 1.75, tx: -645, ty: -111 },
  },
} as const;

type SectionKey = keyof typeof SECTIONS;
const SECTION_KEYS = Object.keys(SECTIONS) as SectionKey[];
const STATUS_ORDER: LotStatus[] = ['available', 'sold', 'reserved'];

function StatusBadge({ status }: { status: LotStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 12px',
        borderRadius: 9999,
        fontSize: 11,
        fontWeight: 700,
        backgroundColor: `${cfg.dot}22`,
        color: cfg.text,
        border: `1px solid ${cfg.dot}55`,
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: cfg.dot, marginRight: 6, display: 'inline-block' }} />
      {cfg.label}
    </span>
  );
}

function LotDrawer({
  lot,
  devName,
  accentColor,
  onClose,
}: {
  lot: LotData | null;
  devName: string;
  accentColor: string;
  onClose: () => void;
}) {
  const waMsg = lot
    ? encodeURIComponent(`Hola Blanca, me interesa el lote ${lot.id} (${lot.m2}m²) en ${devName}. ¿Está disponible?`)
    : '';
  const waUrl = lot ? `https://wa.me/526142350330?text=${waMsg}` : '';

  return (
    <AnimatePresence>
      {lot && (
        <motion.aside
          key="drawer"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 340, damping: 36 }}
          style={{
            position: 'absolute',
            inset: '0 0 0 auto',
            width: 304,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'rgba(250,250,247,0.96)',
            backdropFilter: 'blur(20px)',
            borderLeft: '1px solid rgba(26,58,92,0.12)',
            boxShadow: '-8px 0 40px rgba(0,0,0,0.14)',
            zIndex: 20,
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
              padding: '14px 18px',
              borderBottom: '1px solid rgba(26,58,92,0.09)',
              background: `linear-gradient(90deg, ${accentColor}0a, transparent)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <MapPin size={15} style={{ color: accentColor }} />
              <span style={{ fontSize: 15, fontWeight: 700, color: '#1a2a3a' }}>
                Lote {lot.id}
              </span>
            </div>
            <button
              onClick={onClose}
              style={{ color: '#bbb', background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
              aria-label="Cerrar"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '18px 18px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <StatusBadge status={lot.status} />
              <span style={{ fontFamily: 'monospace', textTransform: 'uppercase', fontSize: 9, color: '#bbb', letterSpacing: '0.22em' }}>
                Manzana {lot.block}
              </span>
            </div>

            <div style={{ border: '1px solid rgba(26,58,92,0.1)', borderRadius: 12, overflow: 'hidden', marginBottom: 18 }}>
              {[
                { label: 'ID del Lote',  value: lot.id,                                         bold: false },
                { label: 'Superficie',   value: `${lot.m2} m²`,                                  bold: false },
                { label: 'Precio',       value: formatMXN(lot.price),                            bold: true  },
                { label: 'Precio / m²',  value: formatMXN(Math.round(lot.price / lot.m2)),       bold: false },
              ].map(({ label, value, bold }, i, arr) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '11px 14px',
                    borderBottom: i < arr.length - 1 ? '1px solid rgba(26,58,92,0.07)' : undefined,
                    backgroundColor: bold ? `${accentColor}08` : undefined,
                  }}
                >
                  <span style={{ fontSize: 12, color: '#888' }}>{label}</span>
                  <span style={{ fontSize: bold ? 17 : 12, fontWeight: bold ? 800 : 600, color: bold ? accentColor : '#333' }}>
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <p style={{ fontFamily: 'monospace', fontSize: 9.5, color: '#bbb', letterSpacing: '0.1em', textAlign: 'center', marginBottom: 16 }}>
              {devName} · Fraccionamiento
            </p>
          </div>

          {/* Footer */}
          <div style={{ padding: '14px 18px 20px', borderTop: '1px solid rgba(26,58,92,0.08)', flexShrink: 0 }}>
            {lot.status === 'available' ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 9,
                  backgroundColor: '#22C55E',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 14,
                  padding: '13px 20px',
                  borderRadius: 13,
                  textDecoration: 'none',
                  boxShadow: '0 4px 18px rgba(34,197,94,0.45)',
                  width: '100%',
                }}
              >
                <Phone className="wa-icon" size={18} />
                Consultar a Blanca
              </a>
            ) : lot.status === 'reserved' ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '13px 20px',
                  borderRadius: 13,
                  backgroundColor: '#FFF8E1',
                  border: '1px solid #F9A825',
                  color: '#7B5800',
                  fontSize: 13,
                  fontWeight: 700,
                  gap: 8,
                }}
              >
                <span style={{ fontSize: 15 }}>⏳</span>
                Lote apartado
              </div>
            ) : (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '13px 20px',
                  borderRadius: 13,
                  backgroundColor: '#f5f5f5',
                  color: '#aaa',
                  fontSize: 13,
                  fontWeight: 600,
                  gap: 8,
                }}
              >
                <X size={15} />
                Lote no disponible
              </div>
            )}
            <p style={{ fontFamily: 'monospace', textAlign: 'center', fontSize: 9, color: '#ccc', letterSpacing: '0.06em', marginTop: 8 }}>
              Blanca Molina · WhatsApp directo
            </p>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function MapsModal({
  open, devName, coordinates, onClose,
}: {
  open: boolean;
  devName: string;
  coordinates: { lat: number; lng: number };
  onClose: () => void;
}) {
  const mapSrc = `https://maps.google.com/maps?q=${coordinates.lat},${coordinates.lng}&z=16&output=embed`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          style={{
            position: 'fixed',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50,
            backgroundColor: 'rgba(0,0,0,0.62)',
            backdropFilter: 'blur(6px)',
          }}
          onClick={onClose}
        >
          <motion.div
            key="modal-panel"
            initial={{ scale: 0.88, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.88, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '90vw',
              maxWidth: 760,
              borderRadius: 20,
              overflow: 'hidden',
              boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
              backgroundColor: '#0d1b2e',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={16} style={{ color: '#6aabda' }} />
                <span style={{ fontSize: 15, fontWeight: 700, color: '#e0f0ff' }}>{devName}</span>
                <span style={{ fontSize: 12, color: '#6aabda', marginLeft: 4 }}>· Ubicación Real</span>
              </div>
              <button onClick={onClose} style={{ color: '#6a8aaa', background: 'none', border: 'none', cursor: 'pointer', padding: 4 }} aria-label="Cerrar mapa">
                <X size={18} />
              </button>
            </div>

            <div style={{ position: 'relative', paddingTop: '55%', backgroundColor: '#1a2a3a' }}>
              <iframe
                title={`Mapa de ${devName}`}
                src={mapSrc}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 18px', fontFamily: 'monospace', fontSize: 10, color: '#4a6a8a', letterSpacing: '0.06em' }}>
              <span>LAT {coordinates.lat.toFixed(4)}</span>
              <span>·</span>
              <span>LNG {coordinates.lng.toFixed(4)}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function LotShape({
  lot, isSelected, isHovered, canInteract, onMouseEnter, onMouseLeave, onClick,
}: {
  lot: LotData;
  isSelected: boolean;
  isHovered: boolean;
  canInteract: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: () => void;
}) {
  const { x, y, w, h } = lotRect(lot);
  const cfg = STATUS_CONFIG[lot.status];
  const isCorner = (lot.gridColumn === '1/3' || lot.gridColumn === '5/6') && lot.gridRow.startsWith('1');

  let fill: string = cfg.fill;
  if (isHovered && canInteract) fill = cfg.hoverFill;
  if (isSelected) fill = '#dbeafe';

  const stroke = isSelected ? '#1a3a8f' : cfg.stroke;
  const strokeWidth = isSelected ? 2 : 1.5;
  const cornerClip = isCorner
    ? `M${x} ${y} L${x + w - 12} ${y} L${x + w} ${y + 12} L${x + w} ${y + h} L${x} ${y + h} Z`
    : null;

  return (
    <g
      onClick={canInteract ? onClick : undefined}
      onMouseEnter={canInteract ? onMouseEnter : undefined}
      onMouseLeave={canInteract ? onMouseLeave : undefined}
      style={{ cursor: canInteract ? 'pointer' : 'default' }}
    >
      {cornerClip ? (
        <path d={cornerClip} fill={fill} stroke={stroke} strokeWidth={strokeWidth} opacity={lot.status === 'sold' ? 0.6 : 1} style={{ transition: 'fill 0.15s' }} />
      ) : (
        <rect x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth={strokeWidth} opacity={lot.status === 'sold' ? 0.6 : 1} rx={1} style={{ transition: 'fill 0.15s' }} />
      )}
      {isSelected && (
        <rect x={x} y={y} width={w} height={h} fill="#1a3a8f" opacity={0.07} rx={1} style={{ pointerEvents: 'none' }} />
      )}
      <text x={x + 4} y={y + h / 2} fontSize={6.5} fontFamily="monospace" fontWeight="700" fill={cfg.text} opacity={0.65}
        style={{ writingMode: 'vertical-rl', textAnchor: 'middle', transform: `rotate(180deg)`, transformOrigin: `${x + 4}px ${y + h / 2}px`, pointerEvents: 'none', userSelect: 'none' }}>
        {lot.id}
      </text>
      <text x={x + w - 4} y={y + h - 4} fontSize={6} fontFamily="monospace" fontWeight="600" fill={cfg.text} opacity={0.5} textAnchor="end"
        style={{ pointerEvents: 'none', userSelect: 'none' }}>
        {lot.m2}m²
      </text>
    </g>
  );
}

export default function InteractiveMap({ development }: { development: Development }) {
  const [zoomedSection, setZoomedSection] = useState<SectionKey | null>(null);
  const [hoveredSection, setHoveredSection] = useState<SectionKey | null>(null);
  const [selectedLot, setSelectedLot] = useState<LotData | null>(null);
  const [hoveredLotId, setHoveredLotId] = useState<string | null>(null);
  const [showMapsModal, setShowMapsModal] = useState(false);

  const { scale, tx, ty } = zoomedSection ? SECTIONS[zoomedSection].zoom : { scale: 1, tx: 0, ty: 0 };
  const svgTransform = `translate(${tx} ${ty}) scale(${scale})`;

  function handleSectionClick(key: SectionKey) { setZoomedSection(key); setSelectedLot(null); }
  function handleLotClick(lot: LotData) {
    if (lot.status === 'sold') return;
    setSelectedLot((prev) => (prev?.id === lot.id ? null : lot));
  }
  function resetZoom() { setZoomedSection(null); setSelectedLot(null); }

  const lotsA = useMemo(() => development.lots.filter((l) => l.block === 'A'), [development]);
  const lotsB = useMemo(() => development.lots.filter((l) => l.block === 'B'), [development]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#F5F5F0', minHeight: '100%' }}
    >
      {/* Status legend bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0, padding: '8px 20px', backgroundColor: '#F0EFE9', borderBottom: '1px solid rgba(26,58,92,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {STATUS_ORDER.map((s) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 12, height: 12, backgroundColor: STATUS_CONFIG[s].fill, border: `2px solid ${STATUS_CONFIG[s].stroke}`, borderRadius: 2 }} />
              <span style={{ fontSize: 11, color: '#666' }}>{STATUS_CONFIG[s].label}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {STATUS_ORDER.map((s) => {
            const cnt = development.lots.filter((l) => l.status === s).length;
            return (
              <span key={s} style={{ fontSize: 11, color: '#888' }}>
                <strong style={{ color: '#333' }}>{cnt}</strong>{' '}{STATUS_CONFIG[s].label.toLowerCase()}
              </span>
            );
          })}
          <span style={{ fontSize: 11, color: '#aaa' }}>Total: {development.lots.length}</span>
        </div>
      </div>

      {/* Map area */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', minHeight: 0 }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            background: '#F5F5F0',
            backgroundImage: 'linear-gradient(rgba(26,58,92,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(26,58,92,0.04) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        >
          <svg viewBox="0 0 840 500" style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible' }} aria-label={`Mapa interactivo de ${development.name}`}>
            <g transform={svgTransform} style={{ transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
              <rect x="20" y="422" width="800" height="58" fill="rgba(200,230,200,0.35)" stroke="rgba(46,125,50,0.25)" strokeWidth="1" strokeDasharray="5 3" rx="2" />
              <text x="420" y="455" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#2E7D32" opacity="0.6" textAnchor="middle" style={{ letterSpacing: '0.3em', textTransform: 'uppercase' }}>Área Verde Común</text>
              {[80, 200, 340, 500, 640, 760].map((x) => (
                <text key={x} x={x} y={453} fontSize="14" fill="#2E7D32" opacity={0.35} textAnchor="middle">🌲</text>
              ))}

              <rect x="20" y="374" width="800" height="44" fill="rgba(195,215,232,0.7)" stroke="rgba(74,127,181,0.4)" strokeWidth="1" rx="1" />
              {Array.from({ length: 36 }, (_, i) => (
                <rect key={i} x={30 + i * 22} y="394" width="13" height="2" fill="rgba(74,127,181,0.4)" rx="1" />
              ))}
              <text x="420" y="400" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#1a3a5c" opacity="0.65" textAnchor="middle" style={{ letterSpacing: '0.35em' }}>── AVENIDA PRINCIPAL ──</text>

              <rect x="261" y="40" width="154" height="335" fill="rgba(200,218,235,0.28)" stroke="rgba(74,127,181,0.2)" strokeWidth="1" rx="1" />
              {Array.from({ length: 16 }, (_, i) => (
                <rect key={i} x="337" y={48 + i * 21} width="2" height="12" fill="rgba(74,127,181,0.3)" />
              ))}
              <circle cx="338" cy="206" r="34" fill="rgba(200,218,235,0.4)" stroke="rgba(74,127,181,0.45)" strokeWidth="2" />
              <circle cx="338" cy="206" r="34" fill="none" stroke="rgba(74,127,181,0.18)" strokeWidth="1" strokeDasharray="3 4" />
              <circle cx="338" cy="206" r="16" fill="rgba(200,230,200,0.5)" stroke="rgba(46,125,50,0.4)" strokeWidth="1.5" />
              <text x="338" y="210" fontSize="13" textAnchor="middle" fill="#2E7D32" opacity="0.55">🌳</text>
              <text x="338" y="254" fontSize="7" fontFamily="monospace" fill="#4a7fb5" opacity="0.65" textAnchor="middle" style={{ letterSpacing: '0.14em' }}>Rotonda</text>
              <text x="338" y="29" fontSize="7" fontFamily="monospace" fontWeight="700" fill="#4a7fb5" opacity="0.7" textAnchor="middle" style={{ letterSpacing: '0.22em', textTransform: 'uppercase' }}>Calle Lateral</text>

              {lotsA.map((lot) => (
                <LotShape key={lot.id} lot={lot} isSelected={selectedLot?.id === lot.id} isHovered={hoveredLotId === lot.id} canInteract={lot.status !== 'sold'}
                  onMouseEnter={() => setHoveredLotId(lot.id)} onMouseLeave={() => setHoveredLotId(null)} onClick={() => handleLotClick(lot)} />
              ))}
              {lotsB.map((lot) => (
                <LotShape key={lot.id} lot={lot} isSelected={selectedLot?.id === lot.id} isHovered={hoveredLotId === lot.id} canInteract={lot.status !== 'sold'}
                  onMouseEnter={() => setHoveredLotId(lot.id)} onMouseLeave={() => setHoveredLotId(null)} onClick={() => handleLotClick(lot)} />
              ))}

              <text x="145" y="38" fontSize="8" fontFamily="monospace" fontWeight="800" fill="#1a3a5c" opacity="0.55" textAnchor="middle" style={{ letterSpacing: '0.32em', textTransform: 'uppercase' }}>Manzana A</text>
              <text x="608" y="38" fontSize="8" fontFamily="monospace" fontWeight="800" fill="#1a3a5c" opacity="0.55" textAnchor="middle" style={{ letterSpacing: '0.32em', textTransform: 'uppercase' }}>Manzana B</text>
              <text x="815" y="20" fontSize="12" fontFamily="monospace" fontWeight="900" fill="#1a3a5c" opacity="0.28" textAnchor="middle">↑ N</text>

              <g transform="translate(760, 482)">
                {[0, 1, 2, 3].map((i) => (
                  <rect key={i} x={i * 12} y="0" width="12" height="6" fill={i % 2 === 0 ? 'rgba(26,58,92,0.38)' : '#F5F5F0'} />
                ))}
                <rect x="0" y="0" width="48" height="6" fill="none" stroke="rgba(26,58,92,0.38)" strokeWidth="0.75" />
                <text x="0" y="16" fontSize="6" fontFamily="monospace" fill="#1a3a5c" opacity="0.35" style={{ letterSpacing: '0.06em' }}>0 ─── 10 m</text>
              </g>

              {SECTION_KEYS.map((key) => {
                const { bounds } = SECTIONS[key];
                const isHov = hoveredSection === key;
                return (
                  <g key={key}>
                    <rect
                      x={bounds.x} y={bounds.y} width={bounds.w} height={bounds.h}
                      fill={isHov ? 'rgba(26,58,143,0.07)' : 'transparent'}
                      stroke={isHov ? 'rgba(26,58,143,0.2)' : 'transparent'}
                      strokeWidth="2" strokeDasharray="5 3" rx="3"
                      style={{ cursor: 'pointer', transition: 'fill 0.2s, stroke 0.2s', opacity: zoomedSection ? 0 : 1, pointerEvents: zoomedSection ? 'none' : 'all' }}
                      onMouseEnter={() => setHoveredSection(key)} onMouseLeave={() => setHoveredSection(null)} onClick={() => handleSectionClick(key)}
                    />
                    <g style={{ opacity: isHov && !zoomedSection ? 1 : 0, pointerEvents: 'none', transition: 'opacity 0.2s' }}>
                      <rect x={bounds.x + bounds.w / 2 - 52} y={bounds.y + bounds.h / 2 - 16} width="104" height="32" rx="16" fill="rgba(26,58,143,0.85)" />
                      <text x={bounds.x + bounds.w / 2} y={bounds.y + bounds.h / 2 + 5} fontSize="10" fontFamily="sans-serif" fontWeight="700" fill="#fff" textAnchor="middle">
                        🔍 Ver Manzana {key}
                      </text>
                    </g>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        <AnimatePresence>
          {zoomedSection && (
            <motion.button key="back-btn" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              transition={{ type: 'spring', stiffness: 350, damping: 30 }} onClick={resetZoom}
              style={{ position: 'absolute', top: 14, left: 14, display: 'flex', alignItems: 'center', gap: 7, backgroundColor: 'rgba(26,58,92,0.9)', backdropFilter: 'blur(8px)', color: '#fff', fontSize: 13, fontWeight: 600, padding: '8px 14px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 4px 16px rgba(0,0,0,0.2)', cursor: 'pointer', zIndex: 10 }}
            >
              <ChevronLeft size={15} />
              Vista completa
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!zoomedSection && (
            <motion.div key="zoom-hint" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.8, duration: 0.4 }}
              style={{ position: 'absolute', bottom: 18, left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 6, backgroundColor: 'rgba(26,58,92,0.75)', backdropFilter: 'blur(8px)', color: 'rgba(255,255,255,0.85)', fontSize: 11, padding: '6px 14px', borderRadius: 16, border: '1px solid rgba(255,255,255,0.1)', pointerEvents: 'none', whiteSpace: 'nowrap' }}
            >
              <ZoomIn size={12} />
              Haz clic en una Manzana para ampliar
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} onClick={() => setShowMapsModal(true)}
          style={{ position: 'absolute', bottom: 18, right: selectedLot ? 322 : 18, display: 'flex', alignItems: 'center', gap: 8, backgroundColor: development.accentColor, color: '#fff', fontSize: 13, fontWeight: 700, padding: '10px 18px', borderRadius: 20, border: 'none', cursor: 'pointer', boxShadow: `0 6px 24px ${development.accentColor}55`, zIndex: 15, transition: 'right 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
        >
          <MapPin size={15} />
          Ver Ubicación Real
        </motion.button>

        <LotDrawer lot={selectedLot} devName={development.name} accentColor={development.accentColor} onClose={() => setSelectedLot(null)} />
      </div>

      <MapsModal open={showMapsModal} devName={development.name} coordinates={development.coordinates} onClose={() => setShowMapsModal(false)} />
    </motion.div>
  );
}