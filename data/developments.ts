export type LotStatus = 'available' | 'sold' | 'reserved';

export interface LotData {
  id: string;
  m2: number;
  price: number;
  status: LotStatus;
  gridColumn: string;
  gridRow: string;
  block: 'A' | 'B';
}

export interface Development {
  slug: string;
  name: string;
  subtitle: string;
  priceRange: string;
  priceFrom: number;
  priceTo: number;
  location: string;
  description: string;
  coordinates: { lat: number; lng: number };
  accentColor: string;
  cardGradient: [string, string];
  lots: LotData[];
}

export const DEVELOPMENTS: Development[] = [
  {
    slug: 'bella-vista',
    name: 'Bella Vista',
    subtitle: 'Fraccionamiento Residencial',
    priceRange: '$392,000 – $1,050,000',
    priceFrom: 392000,
    priceTo: 1050000,
    location: 'Chihuahua, Chih.',
    description: 'Lotes residenciales en un entorno tranquilo con vista panorámica a la sierra.',
    coordinates: { lat: 28.6353, lng: -106.0889 },
    accentColor: '#1a3a5c',
    cardGradient: ['#1a3a5c', '#2d6293'],
    lots: [
      { id: 'A-01', m2: 128, price: 960000,  status: 'available', gridColumn: '1/3', gridRow: '1/3', block: 'A' },
      { id: 'A-02', m2: 90,  price: 630000,  status: 'sold',      gridColumn: '3/4', gridRow: '1/4', block: 'A' },
      { id: 'A-03', m2: 82,  price: 574000,  status: 'reserved',  gridColumn: '1/3', gridRow: '3/4', block: 'A' },
      { id: 'A-04', m2: 76,  price: 532000,  status: 'available', gridColumn: '1/2', gridRow: '4/6', block: 'A' },
      { id: 'A-05', m2: 74,  price: 518000,  status: 'available', gridColumn: '2/4', gridRow: '4/5', block: 'A' },
      { id: 'A-06', m2: 74,  price: 518000,  status: 'sold',      gridColumn: '2/4', gridRow: '5/6', block: 'A' },
      { id: 'B-01', m2: 140, price: 1050000, status: 'available', gridColumn: '1/3', gridRow: '1/3', block: 'B' },
      { id: 'B-02', m2: 84,  price: 588000,  status: 'reserved',  gridColumn: '3/5', gridRow: '1/2', block: 'B' },
      { id: 'B-03', m2: 105, price: 840000,  status: 'available', gridColumn: '5/6', gridRow: '1/4', block: 'B' },
      { id: 'B-04', m2: 84,  price: 588000,  status: 'available', gridColumn: '3/5', gridRow: '2/3', block: 'B' },
      { id: 'B-05', m2: 56,  price: 392000,  status: 'sold',      gridColumn: '1/2', gridRow: '3/4', block: 'B' },
      { id: 'B-06', m2: 56,  price: 392000,  status: 'available', gridColumn: '2/3', gridRow: '3/4', block: 'B' },
      { id: 'B-07', m2: 84,  price: 588000,  status: 'available', gridColumn: '3/5', gridRow: '3/4', block: 'B' },
      { id: 'B-08', m2: 135, price: 1012500, status: 'reserved',  gridColumn: '1/3', gridRow: '4/6', block: 'B' },
      { id: 'B-09', m2: 78,  price: 546000,  status: 'available', gridColumn: '3/4', gridRow: '4/6', block: 'B' },
      { id: 'B-10', m2: 78,  price: 546000,  status: 'sold',      gridColumn: '4/5', gridRow: '4/6', block: 'B' },
      { id: 'B-11', m2: 78,  price: 546000,  status: 'available', gridColumn: '5/6', gridRow: '4/6', block: 'B' },
    ],
  },
  {
    slug: 'los-pinos',
    name: 'Los Pinos',
    subtitle: 'Residencial Sierra',
    priceRange: '$280,000 – $826,000',
    priceFrom: 280000,
    priceTo: 826000,
    location: 'Cuauhtémoc, Chih.',
    description: 'Lotes en zona boscosa de clima fresco, rodeados de naturaleza y acceso a vías principales.',
    coordinates: { lat: 28.4099, lng: -106.8669 },
    accentColor: '#1e5c2a',
    cardGradient: ['#1a4a24', '#2d8c44'],
    lots: [
      { id: 'A-01', m2: 105, price: 682500,  status: 'available', gridColumn: '1/3', gridRow: '1/3', block: 'A' },
      { id: 'A-02', m2: 72,  price: 468000,  status: 'sold',      gridColumn: '3/4', gridRow: '1/4', block: 'A' },
      { id: 'A-03', m2: 65,  price: 422500,  status: 'available', gridColumn: '1/3', gridRow: '3/4', block: 'A' },
      { id: 'A-04', m2: 60,  price: 390000,  status: 'reserved',  gridColumn: '1/2', gridRow: '4/6', block: 'A' },
      { id: 'A-05', m2: 58,  price: 377000,  status: 'available', gridColumn: '2/4', gridRow: '4/5', block: 'A' },
      { id: 'A-06', m2: 58,  price: 377000,  status: 'available', gridColumn: '2/4', gridRow: '5/6', block: 'A' },
      { id: 'B-01', m2: 118, price: 826000,  status: 'available', gridColumn: '1/3', gridRow: '1/3', block: 'B' },
      { id: 'B-02', m2: 68,  price: 476000,  status: 'available', gridColumn: '3/5', gridRow: '1/2', block: 'B' },
      { id: 'B-03', m2: 90,  price: 630000,  status: 'sold',      gridColumn: '5/6', gridRow: '1/4', block: 'B' },
      { id: 'B-04', m2: 68,  price: 476000,  status: 'reserved',  gridColumn: '3/5', gridRow: '2/3', block: 'B' },
      { id: 'B-05', m2: 46,  price: 322000,  status: 'available', gridColumn: '1/2', gridRow: '3/4', block: 'B' },
      { id: 'B-06', m2: 46,  price: 280000,  status: 'sold',      gridColumn: '2/3', gridRow: '3/4', block: 'B' },
      { id: 'B-07', m2: 68,  price: 476000,  status: 'available', gridColumn: '3/5', gridRow: '3/4', block: 'B' },
      { id: 'B-08', m2: 110, price: 770000,  status: 'available', gridColumn: '1/3', gridRow: '4/6', block: 'B' },
      { id: 'B-09', m2: 62,  price: 434000,  status: 'reserved',  gridColumn: '3/4', gridRow: '4/6', block: 'B' },
      { id: 'B-10', m2: 62,  price: 434000,  status: 'available', gridColumn: '4/5', gridRow: '4/6', block: 'B' },
      { id: 'B-11', m2: 62,  price: 434000,  status: 'sold',      gridColumn: '5/6', gridRow: '4/6', block: 'B' },
    ],
  },
  {
    slug: 'valle-sereno',
    name: 'Valle Sereno',
    subtitle: 'Residencial del Valle',
    priceRange: '$441,000 – $1,200,000',
    priceFrom: 441000,
    priceTo: 1200000,
    location: 'Delicias, Chih.',
    description: 'Amplio fraccionamiento en el corazón del valle agrícola, con todos los servicios y escrituración inmediata.',
    coordinates: { lat: 28.1879, lng: -105.4699 },
    accentColor: '#6b3d11',
    cardGradient: ['#4a2a0a', '#9a5c20'],
    lots: [
      { id: 'A-01', m2: 155, price: 1085000, status: 'available', gridColumn: '1/3', gridRow: '1/3', block: 'A' },
      { id: 'A-02', m2: 100, price: 700000,  status: 'sold',      gridColumn: '3/4', gridRow: '1/4', block: 'A' },
      { id: 'A-03', m2: 92,  price: 644000,  status: 'available', gridColumn: '1/3', gridRow: '3/4', block: 'A' },
      { id: 'A-04', m2: 85,  price: 595000,  status: 'available', gridColumn: '1/2', gridRow: '4/6', block: 'A' },
      { id: 'A-05', m2: 82,  price: 574000,  status: 'reserved',  gridColumn: '2/4', gridRow: '4/5', block: 'A' },
      { id: 'A-06', m2: 82,  price: 574000,  status: 'sold',      gridColumn: '2/4', gridRow: '5/6', block: 'A' },
      { id: 'B-01', m2: 160, price: 1200000, status: 'available', gridColumn: '1/3', gridRow: '1/3', block: 'B' },
      { id: 'B-02', m2: 95,  price: 665000,  status: 'available', gridColumn: '3/5', gridRow: '1/2', block: 'B' },
      { id: 'B-03', m2: 120, price: 960000,  status: 'reserved',  gridColumn: '5/6', gridRow: '1/4', block: 'B' },
      { id: 'B-04', m2: 95,  price: 665000,  status: 'available', gridColumn: '3/5', gridRow: '2/3', block: 'B' },
      { id: 'B-05', m2: 63,  price: 441000,  status: 'available', gridColumn: '1/2', gridRow: '3/4', block: 'B' },
      { id: 'B-06', m2: 63,  price: 441000,  status: 'sold',      gridColumn: '2/3', gridRow: '3/4', block: 'B' },
      { id: 'B-07', m2: 95,  price: 665000,  status: 'available', gridColumn: '3/5', gridRow: '3/4', block: 'B' },
      { id: 'B-08', m2: 150, price: 1125000, status: 'sold',      gridColumn: '1/3', gridRow: '4/6', block: 'B' },
      { id: 'B-09', m2: 88,  price: 616000,  status: 'available', gridColumn: '3/4', gridRow: '4/6', block: 'B' },
      { id: 'B-10', m2: 88,  price: 616000,  status: 'reserved',  gridColumn: '4/5', gridRow: '4/6', block: 'B' },
      { id: 'B-11', m2: 88,  price: 616000,  status: 'available', gridColumn: '5/6', gridRow: '4/6', block: 'B' },
    ],
  },
];

export function formatMXN(n: number) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(n);
}

export const STATUS_CONFIG = {
  available: { label: 'Disponible', fill: '#C8E6C9', stroke: '#2E7D32', hoverFill: '#A5D6A7', text: '#1B5E20', dot: '#2E7D32' },
  sold:      { label: 'Vendido',    fill: '#ECEFF1', stroke: '#90A4AE', hoverFill: '#CFD8DC', text: '#607D8B', dot: '#90A4AE' },
  reserved:  { label: 'Apartado',   fill: '#FFF8E1', stroke: '#F9A825', hoverFill: '#FFE082', text: '#7B5800', dot: '#F9A825' },
} as const;