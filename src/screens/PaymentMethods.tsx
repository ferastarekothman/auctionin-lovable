const bg = '#111008';
const cardBorder = '1px solid rgba(255,255,255,0.07)';

export function PaymentMethods() {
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
        <div style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', fontSize: 17, fontWeight: 600 }}>Payment methods</div>
      </div>

      <div style={{ padding: '20px 20px 0' }}>
        {/* Notice */}
        <div style={{ border: '1px solid rgba(201,90,30,0.5)', borderRadius: 14, padding: '13px 16px', display: 'flex', gap: 10, marginBottom: 18 }}>
          <span style={{ fontSize: 13, color: '#E8843C' }}>ⓘ</span>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>A saved card is required to bid. Winning bids are charged automatically.</span>
        </div>

        {/* KNET default */}
        <div style={{ border: '1.5px solid #C95A1E', borderRadius: 16, padding: 16, display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
          <div style={{ width: 46, height: 32, borderRadius: 7, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, fontWeight: 700, letterSpacing: 0.5, color: 'rgba(255,255,255,0.7)', flexShrink: 0 }}>KNET</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>•••• 4412</span>
              <span style={{ fontSize: 9, fontWeight: 700, color: '#E8843C', border: '1px solid #E8843C', borderRadius: 999, padding: '2px 8px', letterSpacing: 0.6 }}>DEFAULT</span>
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>Expires 12/27</div>
          </div>
          <span style={{ fontSize: 16, color: 'rgba(255,255,255,0.3)' }}>···</span>
        </div>

        {/* Visa */}
        <div style={{ background: 'rgba(255,255,255,0.05)', border: cardBorder, borderRadius: 16, padding: 16, display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
          <div style={{ width: 46, height: 32, borderRadius: 7, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, fontWeight: 700, letterSpacing: 0.5, color: 'rgba(255,255,255,0.7)', flexShrink: 0 }}>VISA</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>•••• 8891</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>Expires 04/26</div>
          </div>
          <span style={{ fontSize: 16, color: 'rgba(255,255,255,0.3)' }}>···</span>
        </div>

        {/* Add card */}
        <div style={{ border: '1.5px dashed rgba(255,255,255,0.18)', borderRadius: 16, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: 'rgba(255,255,255,0.6)', cursor: 'pointer', marginBottom: 26 }}>
          + Add card
        </div>

        {/* MyFatoorah note */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: cardBorder, borderRadius: 14, padding: '14px 16px' }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Secured by MyFatoorah</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', lineHeight: 1.5 }}>Card details are tokenised and never stored on AuctioNin servers.</div>
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 10, flexShrink: 0 }}>
        <div style={{ width: 120, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.2)' }} />
      </div>
    </div>
  );
}
