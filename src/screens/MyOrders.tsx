const bg = '#111008';
const cardBorder = '1px solid rgba(255,255,255,0.07)';
const orange = '#E8843C';

export function MyOrders() {
  const orders = [
    { icon: '⌚', id: '#ORD-8822', name: 'Vintage Rolex Watch', price: '45.000 KWD', badge: 'Delivered', c: '#4CC38A', clip: true },
    { icon: '👜', id: '#ORD-8821', name: 'LV Neverfull Bag', price: '125.000 KWD', badge: 'In transit', c: '#E8B44C', clip: false },
    { icon: '📱', id: '#ORD-8820', name: 'Samsung Galaxy S25', price: '85.000 KWD', badge: 'Pending', c: '#E8B44C', clip: false },
    { icon: '👟', id: '#ORD-8819', name: 'Sneakers', price: '22.000 KWD', badge: 'Disputed', c: '#FF5A5A', clip: false },
    { icon: '👟', id: '#ORD-8818', name: 'Nike Dunk Low', price: '18.000 KWD', badge: 'Delivered', c: '#4CC38A', clip: true },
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
        <div style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', fontSize: 17, fontWeight: 600 }}>Orders</div>
      </div>

      {/* Filter pills */}
      <div style={{ display: 'flex', gap: 8, padding: '20px 20px 16px', flexShrink: 0 }}>
        <div style={{ padding: '8px 16px', borderRadius: 999, background: '#C95A1E', fontSize: 13, fontWeight: 600 }}>All</div>
        {['In transit', 'Done', 'Disputed'].map((t) => (
          <div key={t} style={{ padding: '8px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.06)', border: cardBorder, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{t}</div>
        ))}
      </div>

      {/* Orders */}
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {orders.map((o) => (
          <div key={o.id} style={{ background: 'rgba(255,255,255,0.05)', border: cardBorder, borderRadius: 16, padding: 14, display: 'flex', alignItems: 'center', gap: 13 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 19, flexShrink: 0 }}>{o.icon}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginBottom: 3 }}>{o.id}</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 3 }}>{o.name}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: orange }}>{o.price}</div>
            </div>
            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 7, flexShrink: 0 }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: o.c, border: `1px solid ${o.c}`, borderRadius: 6, padding: '3px 9px' }}>{o.badge}</span>
              {o.clip && (
                <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 6, padding: '3px 9px' }}>▶ Clip</span>
              )}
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
