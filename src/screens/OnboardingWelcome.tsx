export function OnboardingWelcome() {
  return (
    <div style={{
      width: 390,
      height: 844,
      background: '#111008',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'Georgia','Times New Roman',serif",
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Status bar */}
      <div style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', flexShrink: 0 }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: '#fff' }}>9:41</span>
        <div style={{ width: 60, height: 14, background: 'rgba(255,255,255,0.15)', borderRadius: 7 }} />
      </div>

      {/* Hero card */}
      <div style={{
        margin: '0 16px',
        borderRadius: 24,
        background: '#1C1408',
        height: 300,
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {/* Orange radial glow */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -55%)',
          width: 220,
          height: 220,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(200,80,20,0.65) 0%, rgba(180,60,10,0.3) 35%, transparent 70%)',
          filter: 'blur(6px)',
        }} />

        {/* Dashed circles */}
        {[130, 175].map((size, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -58%)',
            width: size,
            height: size,
            borderRadius: '50%',
            border: `1px dashed rgba(255,255,255,${i === 0 ? 0.18 : 0.09})`,
          }} />
        ))}

        {/* Hammer icon */}
        <div style={{
          position: 'relative',
          zIndex: 2,
          marginBottom: 36,
        }}>
          <svg width="68" height="68" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Left hammer */}
            <g transform="rotate(-35 34 34)">
              <rect x="18" y="10" width="12" height="22" rx="3" fill="#C8C0B0" />
              <rect x="20" y="10" width="8" height="12" rx="2" fill="#D0C8B8" />
              <rect x="22" y="30" width="4" height="28" rx="2" fill="#9A9080" />
            </g>
            {/* Right hammer */}
            <g transform="rotate(35 34 34)">
              <rect x="38" y="10" width="12" height="22" rx="3" fill="#C8C0B0" />
              <rect x="40" y="10" width="8" height="12" rx="2" fill="#D0C8B8" />
              <rect x="42" y="30" width="4" height="28" rx="2" fill="#9A9080" />
            </g>
          </svg>
        </div>

        {/* Live pill */}
        <div style={{
          position: 'absolute',
          bottom: 20,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(30,22,10,0.85)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 20,
          padding: '6px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          backdropFilter: 'blur(4px)',
          whiteSpace: 'nowrap',
        }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#E06020', flexShrink: 0 }} />
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontFamily: "'Inter',system-ui,sans-serif", fontWeight: 400 }}>
            2,341 bidding live now
          </span>
        </div>
      </div>

      {/* Text content */}
      <div style={{ padding: '28px 22px 0', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 38, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.1, marginBottom: 4 }}>
          Bid live.
        </div>
        <div style={{ fontSize: 38, fontWeight: 700, color: '#E06020', lineHeight: 1.1, marginBottom: 18, fontStyle: 'italic' }}>
          Own the moment.
        </div>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, marginBottom: 6, fontFamily: "'Inter',system-ui,sans-serif", fontWeight: 400 }}>
          Kuwait's live auction house — luxury, cars and fashion, streamed in real time.
        </p>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)', direction: 'rtl', textAlign: 'right', fontFamily: "'Inter',system-ui,sans-serif" }}>
          زايد مباشرة · اشتر الآن · بع بذكاء
        </p>
      </div>

      {/* Bottom area */}
      <div style={{ padding: '0 22px 16px', flexShrink: 0 }}>
        <button style={{
          width: '100%',
          height: 54,
          background: '#E06020',
          border: 'none',
          borderRadius: 27,
          fontSize: 16,
          fontWeight: 600,
          color: '#fff',
          cursor: 'pointer',
          fontFamily: "'Inter',system-ui,sans-serif",
          letterSpacing: 0.2,
        }}>
          Enter the auction
        </button>
      </div>

      {/* Progress dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, paddingBottom: 28, flexShrink: 0 }}>
        <div style={{ width: 20, height: 5, borderRadius: 3, background: '#E06020' }} />
        <div style={{ width: 5, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.2)' }} />
        <div style={{ width: 5, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.2)' }} />
      </div>
    </div>
  );
}
