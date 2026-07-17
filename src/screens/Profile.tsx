const bg = '#111008';
const cardBorder = '1px solid rgba(255,255,255,0.07)';
const serif = "'Playfair Display',Georgia,serif";

export function Profile() {
  const stats = [['128', 'Bids won'], ['45', 'Listings'], ['1.2K', 'Followers'], ['234', 'Following']];
  const account = [
    ['▤', 'Identity', 'Verified', '#4CC38A'],
    ['◈', 'Payment methods', '2 cards', 'rgba(255,255,255,0.4)'],
    ['◇', 'Wallet', '1,234.500 KWD', 'rgba(255,255,255,0.4)'],
  ];
  const activity = [
    ['▦', 'Orders', '2 active'],
    ['♡', 'Saved', '12 items'],
    ['◎', 'Seller hub', ''],
  ];
  const row = (icon: string, label: string, right: string, rightColor: string, key: string) => (
    <div key={key} style={{ background: 'rgba(255,255,255,0.05)', border: cardBorder, borderRadius: 14, padding: '15px 16px', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
      <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>{icon}</span>
      <span style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{label}</span>
      {right && <span style={{ fontSize: 12, color: rightColor, fontWeight: 500 }}>{right}</span>}
      <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>→</span>
    </div>
  );
  return (
    <div style={{ width: 390, height: 844, background: bg, fontFamily: "'Inter','SF Pro Display',system-ui,sans-serif", display: 'flex', flexDirection: 'column', overflow: 'hidden', color: '#fff' }}>
      <div style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', flexShrink: 0 }}>
        <span style={{ fontSize: 15, fontWeight: 600 }}>9:41</span>
        <div style={{ width: 56, height: 14, background: 'rgba(255,255,255,0.15)', borderRadius: 7 }} />
      </div>

      <div style={{ padding: '4px 20px 0', overflow: 'hidden', flex: 1 }}>
        {/* Title + settings */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <span style={{ fontFamily: serif, fontSize: 26, fontWeight: 700 }}>Profile</span>
          <span style={{ fontSize: 17, color: 'rgba(255,255,255,0.5)' }}>⚙</span>
        </div>

        {/* Identity */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
          <div style={{ width: 58, height: 58, borderRadius: '50%', border: '1.5px dashed #D8B46E', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: serif, fontSize: 18 }}>A</div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
              <span style={{ fontFamily: serif, fontSize: 19, fontWeight: 700 }}>Aisha Al-Rashid</span>
              <span style={{ fontSize: 8, fontWeight: 800, letterSpacing: 0.8, color: '#111008', background: '#D8B46E', borderRadius: 999, padding: '3px 8px' }}>VIP</span>
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>@aisha_kw</div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', marginBottom: 20 }}>
          {stats.map(([v, l]) => (
            <div key={l} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 3 }}>{v}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Daily check-in */}
        <div style={{ border: '1px solid rgba(201,90,30,0.55)', borderRadius: 14, padding: '13px 16px', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 3 }}>Daily check-in · 5-day streak</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>23 loyalty points</div>
          </div>
          <div style={{ background: '#C95A1E', borderRadius: 999, padding: '9px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Claim</div>
        </div>

        {/* Account */}
        <div style={{ fontFamily: serif, fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Account</div>
        {account.map(([i, l, r, c]) => row(i, l, r, c, l))}

        {/* Activity */}
        <div style={{ fontFamily: serif, fontSize: 18, fontWeight: 700, margin: '14px 0 12px' }}>Activity</div>
        {activity.map(([i, l, r]) => row(i, l, r, 'rgba(255,255,255,0.4)', l))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 10, flexShrink: 0 }}>
        <div style={{ width: 120, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.2)' }} />
      </div>
    </div>
  );
}
