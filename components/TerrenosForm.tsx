'use client';

import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { DEVELOPMENTS } from '@/data/developments';

interface FormState {
  name: string;
  phone: string;
  email: string;
  development: string;
  message: string;
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 16px',
  borderRadius: 10,
  border: '1px solid rgba(255,255,255,0.1)',
  backgroundColor: 'rgba(255,255,255,0.06)',
  color: '#eaf5ec',
  fontSize: 14,
  outline: 'none',
  boxSizing: 'border-box',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 11,
  color: 'rgba(255,255,255,0.45)',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  marginBottom: 7,
  fontWeight: 600,
};

export default function TerrenosForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    development: '',
    message: '',
  });
  const [sent, setSent] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const dev = form.development || 'información general';
    const lines = [
      `Hola, mi nombre es *${form.name}*.`,
      `Me interesa: *${dev}*`,
      form.phone && `Teléfono: ${form.phone}`,
      form.email && `Correo: ${form.email}`,
      form.message && `Mensaje: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(`https://wa.me/525660012374?text=${encodeURIComponent(lines)}`, '_blank');
    setSent(true);
  }

  if (sent) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '52px 24px',
          backgroundColor: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(114,184,144,0.2)',
          borderRadius: 20,
        }}
      >
        <CheckCircle size={48} style={{ color: '#72b890', marginBottom: 18 }} />
        <h4 style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 10 }}>
          ¡Listo! Te redirigimos a WhatsApp
        </h4>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.65 }}>
          Si no se abrió automáticamente,{' '}
          <button
            onClick={() => setSent(false)}
            style={{
              color: '#72b890',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: 14,
              fontWeight: 600,
              textDecoration: 'underline',
            }}
          >
            vuelve a intentarlo
          </button>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        backgroundColor: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 20,
        padding: '36px 32px',
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <label htmlFor="name" style={labelStyle}>Nombre completo *</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Tu nombre"
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="phone" style={labelStyle}>Teléfono *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="614 000 0000"
            style={inputStyle}
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" style={labelStyle}>Correo electrónico</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="tu@correo.com"
          style={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="development" style={labelStyle}>Desarrollo de interés</label>
        <select
          id="development"
          name="development"
          value={form.development}
          onChange={handleChange}
          style={{ ...inputStyle, cursor: 'pointer' }}
        >
          <option value="" style={{ backgroundColor: '#0c1209' }}>Seleccionar desarrollo...</option>
          {DEVELOPMENTS.map((d) => (
            <option key={d.slug} value={d.name} style={{ backgroundColor: '#0c1209' }}>
              {d.name} — {d.location}
            </option>
          ))}
          <option value="Información general" style={{ backgroundColor: '#0c1209' }}>
            Información general
          </option>
        </select>
      </div>

      <div>
        <label htmlFor="message" style={labelStyle}>Mensaje adicional</label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="¿Tienes alguna pregunta específica sobre lotes, precios o financiamiento?"
          rows={3}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
      </div>

      <button
        type="submit"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          padding: '15px 24px',
          borderRadius: 13,
          background: 'linear-gradient(135deg, #25d366, #128c7e)',
          color: '#fff',
          fontWeight: 700,
          fontSize: 15,
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 24px rgba(37,211,102,0.28)',
          width: '100%',
          marginTop: 4,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Enviar por WhatsApp
      </button>

      <p style={{ textAlign: 'center', fontSize: 11, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.05em' }}>
        Al enviar serás redirigido a WhatsApp con tu consulta lista para enviar.
      </p>
    </form>
  );
}
