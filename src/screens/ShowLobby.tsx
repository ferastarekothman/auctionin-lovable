export function ShowLobby() {
  const upcoming = [
    {user:'@mk_watches',title:'Luxury Watch Drop',viewers:0,starts:'Starts in 5 min',e:'⌚'},
    {user:'@bags_queen',title:'Designer Bags Extravaganza',viewers:0,starts:'Starts in 22 min',e:'👜'},
    {user:'@jewels_kw',title:'Gold & Diamond Collection',viewers:0,starts:'Starts in 1h 10m',e:'💎'},
  ];
  const live = [
    {user:'@luxe_kw',title:'Rolex & AP Collection',viewers:412,bid:'KWD 1,850',e:'⌚'},
    {user:'@gadgets_me',title:'Latest Tech Drop',viewers:891,bid:'KWD 380',e:'📱'},
  ];
  return (
    <div style={{width:390,height:844,background:'#FAF9F6',fontFamily:"'Inter',system-ui,sans-serif",overflow:'hidden',display:'flex',flexDirection:'column'}}>
      <div style={{height:44}}/>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 16px 14px'}}>
        <span style={{fontSize:20,fontWeight:800,color:'#111827'}}>Live Shows</span>
        <div style={{background:'#EF4444',borderRadius:8,padding:'4px 10px',display:'flex',gap:4,alignItems:'center'}}>
          <div style={{width:6,height:6,borderRadius:3,background:'#fff'}}/>
          <span style={{fontSize:11,fontWeight:700,color:'#fff'}}>LIVE</span>
        </div>
      </div>
      {/* Active shows */}
      <div style={{padding:'0 16px',marginBottom:8,display:'flex',justifyContent:'space-between'}}>
        <span style={{fontSize:13,fontWeight:700,color:'#111827'}}>🔴 Happening Now</span>
        <span style={{fontSize:12,color:'#FF8247',fontWeight:500}}>See all ({live.length})</span>
      </div>
      <div style={{display:'flex',gap:10,padding:'0 16px',overflowX:'auto',marginBottom:16}}>
        {live.map((s,i)=>(
          <div key={i} style={{minWidth:170,borderRadius:18,overflow:'hidden',background:'#1B2D4F',cursor:'pointer',position:'relative'}}>
            <div style={{height:110,background:`linear-gradient(160deg,${['#1a3a5c','#2d1b4f'][i]},#0F1923)`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:44}}>{s.e}</div>
            <div style={{position:'absolute',top:8,left:8,background:'#EF4444',borderRadius:4,padding:'2px 5px'}}><span style={{fontSize:8,fontWeight:700,color:'#fff'}}>LIVE</span></div>
            <div style={{position:'absolute',top:8,right:8,background:'rgba(0,0,0,0.5)',borderRadius:4,padding:'2px 5px'}}><span style={{fontSize:8,color:'#fff'}}>👁 {s.viewers}</span></div>
            <div style={{padding:'8px 10px'}}>
              <div style={{fontSize:10,color:'rgba(255,255,255,0.5)',marginBottom:1}}>{s.user}</div>
              <div style={{fontSize:12,fontWeight:600,color:'#fff',marginBottom:4}}>{s.title}</div>
              <div style={{fontSize:11,fontWeight:700,color:'#FF8247'}}>Top bid: {s.bid}</div>
            </div>
          </div>
        ))}
      </div>
      {/* Upcoming */}
      <div style={{padding:'0 16px',marginBottom:8,display:'flex',justifyContent:'space-between'}}>
        <span style={{fontSize:13,fontWeight:700,color:'#111827'}}>🗓 Upcoming Shows</span>
        <span style={{fontSize:12,color:'#FF8247',fontWeight:500}}>Notify me</span>
      </div>
      <div style={{flex:1,overflowY:'auto',padding:'0 16px',display:'flex',flexDirection:'column',gap:10}}>
        {upcoming.map((s,i)=>(
          <div key={i} style={{background:'#FFF',borderRadius:16,padding:'12px 14px',border:'1px solid #E5E4E0',display:'flex',gap:12,alignItems:'center',cursor:'pointer'}}>
            <div style={{width:50,height:50,borderRadius:12,background:['#FEF3C7','#FCE7F3','#FDE8FF'][i],display:'flex',alignItems:'center',justifyContent:'center',fontSize:26,flexShrink:0}}>{s.e}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:600,color:'#111827',marginBottom:2}}>{s.title}</div>
              <div style={{fontSize:11,color:'#9CA3AF',marginBottom:4}}>{s.user}</div>
              <div style={{display:'flex',alignItems:'center',gap:4}}>
                <span style={{fontSize:11,color:'#FF8247',fontWeight:600}}>⏰ {s.starts}</span>
              </div>
            </div>
            <div style={{background:'#F0F3F7',borderRadius:10,padding:'6px 10px',cursor:'pointer',flexShrink:0}}>
              <span style={{fontSize:11,color:'#6B7280'}}>🔔 Remind</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{height:16}}/>
    </div>
  );
}
