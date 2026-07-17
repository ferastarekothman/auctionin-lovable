export function PhoneAuth() {
  const digits = ['4', '7', '1', '', '', ''];

  const box: React.CSSProperties = {
    width: 46,
    height: 54,
    borderRadius: 12,
    background: 'rgba(255,255,255,0.07)',
    border: '1.5px solid rgba(255,255,255,0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 22,
    fontWeight: 600,
    color: '#fff',
    position: 'relative',
  };

  const activeBox: React.CSSProperties = {
    ...box,
    border: '1.5px solid #C95A1E',
    background: 'rgba(201,90,30,0.08)',
  };

  return (
    <div style={{
      width: 390,
      height: 844,
      background: '#111008',
      fontFamily: "'Inter','SF Pro Display',system-ui,sans-serif",
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      color: '#fff',
    }}>
      {/* Status bar */}
      <div style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', flexShrink: 0 }}>
        <span style={{ fontSize: 15, fontWeight: 600 }}>9:41</span>
        <div style={{ width: 56, height: 14, background: 'rgba(255,255,255,0.15)', borderRadius: 7 }} />
      </div>

      {/* Back button */}
      <div style={{ padding: '4px 20px 0', flexShrink: 0 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'rgba(255,255,255,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
        }}>
          <span style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)', lineHeight: 1 }}>←</span>
        </div>
      </div>

      {/* Heading */}
      <div style={{ padding: '24px 22px 28px', flexShrink: 0 }}>
        <div style={{ fontSize: 36, fontWeight: 700, color: '#fff', marginBottom: 8, lineHeight: 1.1 }}>
          Your number
        </div>
        <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.4)', fontWeight: 400 }}>
          We'll text a six-digit code.
        </div>
      </div>

      {/* Phone input */}
      <div style={{ padding: '0 22px', marginBottom: 28, flexShrink: 0 }}>
        <div style={{
          height: 52,
          background: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 14,
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          gap: 10,
        }}>
          <span style={{ fontSize: 18 }}>🇰🇼</span>
          <span style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>+965</span>
          <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.15)' }} />
          <span style={{ fontSize: 15, color: 'rgba(255,255,255,0.3)', letterSpacing: 1 }}>9XXX XXXX</span>
        </div>
      </div>

      {/* OTP section */}
      <div style={{ padding: '0 22px', flexShrink: 0 }}>
        <div style={{
          fontSize: 11,
          fontWeight: 600,
          color: 'rgba(255,255,255,0.35)',
          letterSpacing: 1.5,
          marginBottom: 14,
          textTransform: 'uppercase',
        }}>
          Verification Code
        </div>

        {/* OTP boxes */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          {digits.map((d, i) => {
            const isActive = i === 3;
            const isEmpty = d === '';
            return (
              <div key={i} style={isActive ? activeBox : box}>
                {isActive ? (
                  <div style={{
                    width: 2,
                    height: 24,
                    background: '#C95A1E',
                    borderRadius: 1,
                  }} />
                ) : isEmpty ? null : (
                  <span>{d}</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Resend row */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 4 }}>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>Didn't get it?</span>
          <span style={{ fontSize: 13, color: '#C95A1E', fontWeight: 500 }}>Resend in 0:47</span>
        </div>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* CTA */}
      <div style={{ padding: '0 22px 16px', flexShrink: 0 }}>
        <button style={{
          width: '100%',
          height: 54,
          background: '#C95A1E',
          border: 'none',
          borderRadius: 27,
          fontSize: 16,
          fontWeight: 600,
          color: '#fff',
          cursor: 'pointer',
          fontFamily: 'inherit',
          letterSpacing: 0.2,
        }}>
          Verify &amp; continue
        </button>
      </div>

      {/* Home indicator */}
      <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 10, flexShrink: 0 }}>
        <div style={{ width: 120, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.18)' }} />
      </div>
    </div>
  );
}
