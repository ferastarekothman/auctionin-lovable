const bg = '#111008';
const cardBorder = '1px solid rgba(255,255,255,0.07)';
const orange = '#E8843C';
const serif = "'Playfair Display',Georgia,serif";

export function Earnings() {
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
        <div style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', fontSize: 17, fontWeight: 600 }}>Earnings</div>
      </div>

      <div style={{ padding: '22px 20px 0' }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.4, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', marginBottom: 8 }}>Available to withdraw</div>
        <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>890.500 <span style={{ fontSize: 14, fontWeight: 500, color: 'rgba(255,255,255,0.4)' }}>KWD</span></div>

        <div style={{ background: '#C95A1E', borderRadius: 999, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700, cursor: 'pointer', margin: '20px 0' }}>Withdraw to bank</div>

        {/* Balance breakdown */}
        <div style={{ background: 'rgba(255,255,255,0.05)', border: cardBorder, borderRadius: 16, padding: 16, marginBottom: 14 }}>
          <div style={{ display: 'flex', gap: 3, height: 6, borderRadius: 3, overflow: 'hidden', marginBottom: 14 }}>
            <div style={{ flex: 890, background: '#4CC38A' }} />
            <div style={{ flex: 300, background: '#E8B44C' }} />
            <div style={{ flex: 44, background: '#FF5A5A' }} />
          </div>
          {[['#4CC38A', 'Available', '890.500 KWD'], ['#E8B44C', 'In escrow (24h)', '300.000 KWD'], ['#FF5A5A', 'Frozen · dispute', '44.000 KWD']].map(([c, l, v]) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0' }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: c }} />
              <div style={{ flex: 1, fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>{l}</div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{v}</div>
            </div>
          ))}
        </div>

        {/* VIP rate card */}
        <div style={{ border: '1px solid rgba(216,180,110,0.4)', borderRadius: 16, padding: 16, marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 12 }}>
            <span style={{ fontSize: 13 }}>👑</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#D8B46E' }}>Your VIP rate</span>
          </div>
          {[['Commission', '4.5%', '#fff'], ['Payment processing', 'Absorbed by AuctioNin', '#4CC38A'], ['You keep', '95.5% of every sale', '#fff']].map(([l, v, c]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0' }}>
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>{l}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: c }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Payouts */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
          <span style={{ fontFamily: serif, fontSize: 20, fontWeight: 700 }}>Payouts</span>
          <span style={{ fontSize: 13, color: orange }}>All</span>
        </div>
        {[['125.000 KWD', 'Jul 10 · NBK ••4412'], ['340.000 KWD', 'Jul 3 · NBK ••4412'], ['210.500 KWD', 'Jun 26 · NBK ••4412']].map(([v, m]) => (
          <div key={m} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 3 }}>{v}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>{m}</div>
            </div>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#4CC38A', border: '1px solid #4CC38A', borderRadius: 6, padding: '3px 9px', letterSpacing: 0.5 }}>PAID</span>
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
