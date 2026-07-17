const bg = '#111008';
const card = 'rgba(255,255,255,0.05)';
const cardBorder = '1px solid rgba(255,255,255,0.07)';
const orange = '#E8843C';

function StatusBar() {
  return (
    <div style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', flexShrink: 0 }}>
      <span style={{ fontSize: 15, fontWeight: 600 }}>9:41</span>
      <div style={{ width: 56, height: 14, background: 'rgba(255,255,255,0.15)', borderRadius: 7 }} />
    </div>
  );
}

function Header({ title }: { title: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', padding: '4px 20px 0', flexShrink: 0, position: 'relative', height: 44 }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 1 }}>
        <span style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)', lineHeight: 1 }}>←</span>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', fontSize: 17, fontWeight: 600 }}>{title}</div>
    </div>
  );
}

const listings = [
  { icon: '⌚', name: 'Rolex Datejust', price: '45.000', badge: 'Live', badgeColor: '#FF5A5A', meta: '12 bids · lot 4' },
  { icon: '👜', name: 'LV Neverfull', price: '125.000', badge: 'Scheduled', badgeColor: '#E8B44C', meta: 'Fri 18 Jul' },
  { icon: '💍', name: 'Diamond Ring', price: '200.000', badge: 'Active', badgeColor: '#4CC38A', meta: '4 watchers' },
  { icon: '👟', name: 'Nike Dunk Low', price: '32.500', badge: 'Draft', badgeColor: 'rgba(255,255,255,0.5)', meta: 'Missing photos' },
];

export function MyListings() {
  return (
    <div style={{ width: 390, height: 844, background: bg, fontFamily: "'Inter','SF Pro Display',system-ui,sans-serif", display: 'flex', flexDirection: 'column', overflow: 'hidden', color: '#fff' }}>
      <StatusBar />
      <Header title="My listings" />

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, padding: '20px 20px 16px', flexShrink: 0 }}>
        <div style={{ padding: '8px 16px', borderRadius: 999, background: '#C95A1E', fontSize: 13, fontWeight: 600 }}>Active 24</div>
        <div style={{ padding: '8px 16px', borderRadius: 999, background: 'rgba(255,255,255,0.06)', border: cardBorder, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>Drafts 3</div>
        <div style={{ padding: '8px 16px', borderRadius: 999, background: 'rgba(255,255,255,0.06)', border: cardBorder, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>Sold 88</div>
      </div>

      {/* Listing cards */}
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {listings.map((l) => (
          <div key={l.name} style={{ background: card, border: cardBorder, borderRadius: 16, padding: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 46, height: 46, borderRadius: 12, background: 'rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{l.icon}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{l.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: l.badgeColor, border: `1px solid ${l.badgeColor}`, borderRadius: 6, padding: '2px 7px', letterSpacing: 0.3 }}>{l.badge}</span>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>{l.meta}</span>
              </div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: orange }}>{l.price} <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>KWD</span></div>
              <div style={{ fontSize: 16, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>···</div>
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
