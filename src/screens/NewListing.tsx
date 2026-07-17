import type { CSSProperties } from 'react';

const bg = '#111008';
const cardBorder = '1px solid rgba(255,255,255,0.07)';

export function NewListing() {
  const label: CSSProperties = { fontSize: 10, fontWeight: 700, letterSpacing: 1.4, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', marginBottom: 10 };
  return (
    <div style={{ width: 390, height: 844, background: bg, fontFamily: "'Inter','SF Pro Display',system-ui,sans-serif", display: 'flex', flexDirection: 'column', overflow: 'hidden', color: '#fff' }}>
      <div style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', flexShrink: 0 }}>
        <span style={{ fontSize: 15, fontWeight: 600 }}>9:41</span>
        <div style={{ width: 56, height: 14, background: 'rgba(255,255,255,0.15)', borderRadius: 7 }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', padding: '4px 20px 0', flexShrink: 0, position: 'relative', height: 44 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1 }}>
          <span style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)' }}>←</span>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', fontSize: 17, fontWeight: 600 }}>New listing</div>
      </div>

      {/* Step progress */}
      <div style={{ display: 'flex', gap: 8, padding: '16px 20px 20px', flexShrink: 0 }}>
        {[1, 1, 0, 0].map((on, i) => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: on ? '#C95A1E' : 'rgba(255,255,255,0.12)' }} />
        ))}
      </div>

      <div style={{ padding: '0 20px', flex: 1, overflow: 'hidden' }}>
        {/* Photos */}
        <div style={label}>Photos</div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 22 }}>
          {['⌚', '⌚'].map((e, i) => (
            <div key={i} style={{ width: 62, height: 62, borderRadius: 14, background: 'rgba(255,255,255,0.06)', border: cardBorder, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{e}</div>
          ))}
          {[0, 1].map((i) => (
            <div key={i} style={{ width: 62, height: 62, borderRadius: 14, border: '1.5px dashed rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, color: 'rgba(255,255,255,0.35)' }}>+</div>
          ))}
        </div>

        {/* Title */}
        <div style={label}>Title</div>
        <div style={{ background: 'rgba(255,255,255,0.05)', border: cardBorder, borderRadius: 14, padding: '16px 16px', fontSize: 15, color: 'rgba(255,255,255,0.45)', marginBottom: 22 }}>
          Vintage Rolex Datejust
        </div>

        {/* Selling format */}
        <div style={label}>Selling format</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
          <div style={{ background: 'rgba(201,90,30,0.10)', border: '1.5px solid #C95A1E', borderRadius: 14, padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 3 }}>Live auction</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>Sell in your next show</div>
            </div>
            <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#C95A1E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff' }} />
            </div>
          </div>
          {[['Timed auction', 'Runs for a set period'], ['Buy now', 'Fixed price']].map(([t, s]) => (
            <div key={t} style={{ background: 'rgba(255,255,255,0.05)', border: cardBorder, borderRadius: 14, padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 500, color: 'rgba(255,255,255,0.85)', marginBottom: 3 }}>{t}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>{s}</div>
              </div>
              <div style={{ width: 18, height: 18, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.25)' }} />
            </div>
          ))}
        </div>

        {/* Prices */}
        <div style={{ display: 'flex', gap: 12 }}>
          {[['Start price', '20.000 KWD'], ['Reserve', '40.000 KWD']].map(([l, v]) => (
            <div key={l} style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: cardBorder, borderRadius: 14, padding: '12px 14px' }}>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 5 }}>{l}</div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '12px 20px 12px', flexShrink: 0 }}>
        <div style={{ background: '#C95A1E', borderRadius: 999, height: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>Continue</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 10, flexShrink: 0 }}>
        <div style={{ width: 120, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.2)' }} />
      </div>
    </div>
  );
}
