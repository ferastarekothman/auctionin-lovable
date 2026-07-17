const bg = '#111008';
const cardBorder = '1px solid rgba(255,255,255,0.07)';

export function Wallet() {
  const txns = [
    ['+', 'Wallet top-up', 'Jul 13', '+200.000 KWD', '#4CC38A'],
    ['◷', 'Escrow · Lot 04', 'Jul 12', '−45.000 KWD', '#FF6B6B'],
    ['◆', 'Seller earnings', 'Jul 10', '+125.000 KWD', '#4CC38A'],
    ['◈', 'Marketplace buy', 'Jul 9', '−12.500 KWD', '#FF6B6B'],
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
        <div style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', fontSize: 17, fontWeight: 600 }}>Wallet</div>
      </div>

      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.4, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', marginBottom: 8 }}>Total balance</div>
        <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>1,234.500 <span style={{ fontSize: 14, fontWeight: 500, color: 'rgba(255,255,255,0.4)' }}>KWD</span></div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 6 }}>≈ $4,030 USD</div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 12, margin: '20px 0' }}>
          <div style={{ flex: 1, background: '#C95A1E', borderRadius: 999, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>Top up</div>
          <div style={{ flex: 1, background: 'transparent', border: '1px solid rgba(255,255,255,0.18)', borderRadius: 999, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>Withdraw</div>
        </div>

        {/* Breakdown */}
        <div style={{ background: 'rgba(255,255,255,0.05)', border: cardBorder, borderRadius: 16, padding: 16, marginBottom: 18 }}>
          <div style={{ display: 'flex', gap: 3, height: 6, borderRadius: 3, overflow: 'hidden', marginBottom: 14 }}>
            <div style={{ flex: 890, background: '#4CC38A' }} />
            <div style={{ flex: 300, background: '#E8B44C' }} />
            <div style={{ flex: 44, background: '#FF5A5A' }} />
          </div>
          {[['#4CC38A', 'Available', '890.500'], ['#E8B44C', 'In escrow (24h)', '300.000'], ['#FF5A5A', 'Frozen · dispute', '44.000']].map(([c, l, v]) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0' }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: c }} />
              <div style={{ flex: 1, fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>{l}</div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{v}</div>
            </div>
          ))}
        </div>

        {/* Filter pills */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <div style={{ padding: '7px 18px', borderRadius: 999, background: '#C95A1E', fontSize: 13, fontWeight: 600 }}>All</div>
          <div style={{ padding: '7px 18px', borderRadius: 999, background: 'rgba(255,255,255,0.06)', border: cardBorder, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>In</div>
          <div style={{ padding: '7px 18px', borderRadius: 999, background: 'rgba(255,255,255,0.06)', border: cardBorder, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>Out</div>
        </div>

        {/* Transactions */}
        {txns.map(([ic, l, d, v, c]) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '10px 0' }}>
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, color: 'rgba(255,255,255,0.7)', flexShrink: 0 }}>{ic}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 3 }}>{l}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>{d}</div>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: c }}>{v}</div>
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
