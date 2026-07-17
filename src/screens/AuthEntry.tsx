export function AuthEntry() {
  const btn: React.CSSProperties = {
    width: '100%',
    borderRadius: 16,
    padding: '0 18px',
    height: 68,
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    cursor: 'pointer',
    border: 'none',
    background: 'transparent',
    boxSizing: 'border-box',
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
      <div style={{ padding: '24px 22px 32px', flexShrink: 0 }}>
        <div style={{ fontSize: 36, fontWeight: 700, color: '#fff', marginBottom: 8, lineHeight: 1.1 }}>
          Welcome
        </div>
        <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.4)', fontWeight: 400 }}>
          Choose how you'd like to continue.
        </div>
      </div>

      {/* Auth options */}
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>

        {/* Instagram — highlighted */}
        <div style={{
          ...btn,
          background: '#C95A1E',
          borderRadius: 16,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.18)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.9)' }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#fff', marginBottom: 2 }}>Continue with Instagram</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontWeight: 400 }}>Business or creator account</div>
          </div>
          <span style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)' }}>→</span>
        </div>

        {/* Google */}
        <div style={{
          ...btn,
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>G</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 500, color: 'rgba(255,255,255,0.85)' }}>Continue with Google</div>
          </div>
          <span style={{ fontSize: 16, color: 'rgba(255,255,255,0.35)' }}>→</span>
        </div>

        {/* Phone */}
        <div style={{
          ...btn,
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <span style={{ fontSize: 16 }}>📞</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 500, color: 'rgba(255,255,255,0.85)', marginBottom: 2 }}>Continue with phone</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', fontWeight: 400 }}>Kuwait &amp; GCC</div>
          </div>
          <span style={{ fontSize: 16, color: 'rgba(255,255,255,0.35)' }}>→</span>
        </div>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Terms */}
      <div style={{ padding: '0 32px 20px', textAlign: 'center', flexShrink: 0 }}>
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.25)', lineHeight: 1.6 }}>
          By continuing you agree to our{' '}
          <span style={{ color: 'rgba(255,255,255,0.45)', textDecoration: 'underline' }}>Terms of Service</span>
          {' '}and{' '}
          <span style={{ color: 'rgba(255,255,255,0.45)', textDecoration: 'underline' }}>Privacy Policy</span>
          .
        </span>
      </div>

      {/* Home indicator */}
      <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 10, flexShrink: 0 }}>
        <div style={{ width: 120, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.2)' }} />
      </div>
    </div>
  );
}
