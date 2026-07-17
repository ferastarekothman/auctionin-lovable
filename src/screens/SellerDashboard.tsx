const bg = '#111008';
const cardBorder = '1px solid rgba(255,255,255,0.07)';
const orange = '#E8843C';
const serif = "'Playfair Display',Georgia,serif";

export function SellerDashboard() {
  const bars = [22, 30, 26, 34, 30, 42, 36, 46, 40, 66, 34, 78];
  const stats = [
    ['Orders', '34', '+6'],
    ['Escrowed', '245.000', '24h'],
    ['Followers', '1,203', '+48'],
    ['Score', '87/100', 'Excellent'],
  ];
  const orders = [
    ['Rolex Datejust', '#8822', '45.000 KWD', 'Delivered', '#4CC38A'],
    ['LV Neverfull', '#8821', '125.000 KWD', 'In transit', '#E8B44C'],
    ['Galaxy S25', '#8820', '85.000 KWD', 'Pending', '#E8B44C'],
  ];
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
        <div style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', fontSize: 17, fontWeight: 600 }}>Dashboard</div>
      </div>

      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.4, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', marginBottom: 8 }}>Revenue · Last 30 days</div>
        <div style={{ fontSize: 38, fontWeight: 700, letterSpacing: -1, marginBottom: 6 }}>1,245.750 <span style={{ fontSize: 14, fontWeight: 500, color: 'rgba(255,255,255,0.4)' }}>KWD</span></div>
        <div style={{ fontSize: 13, marginBottom: 16 }}>
          <span style={{ color: '#4CC38A', fontWeight: 600 }}>↑ 18%</span>
          <span style={{ color: 'rgba(255,255,255,0.35)' }}> vs previous 30 days</span>
        </div>

        {/* Bar chart */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80, marginBottom: 24 }}>
          {bars.map((h, i) => (
            <div key={i} style={{ flex: 1, height: h, borderRadius: 4, background: i === 9 || i === 11 ? '#C95A1E' : 'rgba(255,255,255,0.12)' }} />
          ))}
        </div>

        {/* Stat grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
          {stats.map(([l, v, s]) => (
            <div key={l} style={{ background: 'rgba(255,255,255,0.05)', border: cardBorder, borderRadius: 16, padding: '14px 16px' }}>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginBottom: 6 }}>{l}</div>
              <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{v}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>{s}</div>
            </div>
          ))}
        </div>

        {/* Recent orders */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
          <span style={{ fontFamily: serif, fontSize: 20, fontWeight: 700 }}>Recent orders</span>
          <span style={{ fontSize: 13, color: orange }}>All</span>
        </div>
        {orders.map(([t, id, v, badge, c]) => (
          <div key={id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 3 }}>{t}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>{id}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: orange, marginBottom: 4 }}>{v}</div>
              <span style={{ fontSize: 10, fontWeight: 600, color: c, border: `1px solid ${c}`, borderRadius: 6, padding: '2px 8px' }}>{badge}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 10, flexShrink: 0 }}>
        <div style={{ width: 120, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.2)' }} />
      </div>
    </div>
  );
}
