const bg = '#111008';
const serif = "'Playfair Display',Georgia,serif";

export function KycVerify() {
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
        <div style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', fontSize: 17, fontWeight: 600 }}>Verify identity</div>
      </div>

      {/* Step progress */}
      <div style={{ padding: '16px 20px 0', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
          {[1, 1, 1, 0].map((on, i) => (
            <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: on ? '#C95A1E' : 'rgba(255,255,255,0.12)' }} />
          ))}
        </div>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.4, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' }}>Step 3 of 4</div>
      </div>

      <div style={{ padding: '20px 20px 0', flex: 1 }}>
        <div style={{ fontFamily: serif, fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Upload your ID</div>
        <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', marginBottom: 20 }}>Civil ID or passport. Front and back.</div>

        {/* Toggle */}
        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.06)', borderRadius: 999, padding: 4, marginBottom: 20 }}>
          <div style={{ flex: 1, background: '#C95A1E', borderRadius: 999, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700 }}>Civil ID</div>
          <div style={{ flex: 1, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: 'rgba(255,255,255,0.55)' }}>Passport</div>
        </div>

        {/* Front side — uploaded */}
        <div style={{ border: '1px solid rgba(76,195,138,0.5)', borderRadius: 16, padding: '26px 16px', textAlign: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 18, color: '#4CC38A', marginBottom: 10 }}>✓</div>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 5 }}>Front side</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>civil-id-front.jpg</div>
        </div>

        {/* Back side — empty */}
        <div style={{ border: '1.5px dashed rgba(255,255,255,0.18)', borderRadius: 16, padding: '26px 16px', textAlign: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 18, color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>▣</div>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 5 }}>Back side</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>Tap to capture or upload</div>
        </div>

        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', textAlign: 'center' }}>Make sure all text is readable and corners are visible.</div>
      </div>

      {/* CTA */}
      <div style={{ padding: '12px 20px 12px', flexShrink: 0 }}>
        <div style={{ background: '#C95A1E', borderRadius: 999, height: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>Continue to step 4</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 10, flexShrink: 0 }}>
        <div style={{ width: 120, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.2)' }} />
      </div>
    </div>
  );
}
