const bg = '#111008';
const cardBorder = '1px solid rgba(255,255,255,0.07)';
const serif = "'Playfair Display',Georgia,serif";
const gold = '#D8B46E';

export function VipPlans() {
  return (
    <div style={{ width: 390, height: 844, background: bg, fontFamily: "'Inter','SF Pro Display',system-ui,sans-serif", display: 'flex', flexDirection: 'column', overflow: 'hidden', color: '#fff' }}>
      <div style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', flexShrink: 0 }}>
        <span style={{ fontSize: 15, fontWeight: 600 }}>9:41</span>
        <div style={{ width: 56, height: 14, background: 'rgba(255,255,255,0.15)', borderRadius: 7 }} />
      </div>
      <div style={{ padding: '4px 20px 0', flexShrink: 0 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)' }}>←</span>
        </div>
      </div>

      <div style={{ textAlign: 'center', padding: '14px 20px 20px', flexShrink: 0 }}>
        <div style={{ fontFamily: serif, fontSize: 30, fontWeight: 700, marginBottom: 8 }}>Choose your tier</div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>Lower commission. Sell live. Stand out.</div>
      </div>

      <div style={{ padding: '0 20px', flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Classic */}
        <div style={{ background: 'rgba(255,255,255,0.04)', border: cardBorder, borderRadius: 18, padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
            <span style={{ fontFamily: serif, fontSize: 20, fontWeight: 700 }}>Classic</span>
            <span style={{ fontSize: 17, fontWeight: 700 }}>Free</span>
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: 12 }}>No selling</div>
          {['Browse and bid', 'Join every live show', 'Buyer protection'].map((f) => (
            <div key={f} style={{ display: 'flex', gap: 9, alignItems: 'center', padding: '4px 0' }}>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>✓</span>
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{f}</span>
            </div>
          ))}
        </div>

        {/* Business */}
        <div style={{ background: 'rgba(255,255,255,0.05)', border: cardBorder, borderRadius: 18, padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontFamily: serif, fontSize: 20, fontWeight: 700 }}>Business</span>
              <span style={{ fontSize: 8, fontWeight: 700, letterSpacing: 0.7, border: '1px solid rgba(255,255,255,0.3)', color: 'rgba(255,255,255,0.7)', borderRadius: 999, padding: '3px 8px' }}>POPULAR</span>
            </div>
            <span style={{ fontSize: 17, fontWeight: 700 }}>25 KWD <span style={{ fontSize: 11, fontWeight: 400, color: 'rgba(255,255,255,0.35)' }}>/mo</span></span>
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: 12 }}>6% commission</div>
          {['Everything in Classic', 'List and sell items', 'Host live shows'].map((f) => (
            <div key={f} style={{ display: 'flex', gap: 9, alignItems: 'center', padding: '4px 0' }}>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>✓</span>
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{f}</span>
            </div>
          ))}
        </div>

        {/* VIP */}
        <div style={{ background: 'rgba(216,180,110,0.05)', border: `1px solid ${gold}`, borderRadius: 18, padding: 18, position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 13 }}>👑</span>
              <span style={{ fontFamily: serif, fontSize: 20, fontWeight: 700, color: gold }}>VIP</span>
              <span style={{ fontSize: 8, fontWeight: 700, letterSpacing: 0.7, border: `1px solid ${gold}`, color: gold, borderRadius: 999, padding: '3px 8px' }}>BEST VALUE</span>
            </div>
            <span style={{ fontSize: 17, fontWeight: 700 }}>45 KWD <span style={{ fontSize: 11, fontWeight: 400, color: 'rgba(255,255,255,0.35)' }}>/mo</span></span>
          </div>
          <div style={{ fontSize: 12, color: gold, paddingBottom: 12, borderBottom: '1px solid rgba(216,180,110,0.2)', marginBottom: 12 }}>4.5% commission</div>
          {['Everything in Business', 'Priority support', 'Gold ring & badge', 'Manual-accept window'].map((f) => (
            <div key={f} style={{ display: 'flex', gap: 9, alignItems: 'center', padding: '4px 0' }}>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>✓</span>
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{f}</span>
            </div>
          ))}
          <div style={{ background: gold, color: '#111008', borderRadius: 999, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 14 }}>Upgrade to VIP</div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 10px', flexShrink: 0 }}>
        <div style={{ width: 120, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.2)' }} />
      </div>
    </div>
  );
}
