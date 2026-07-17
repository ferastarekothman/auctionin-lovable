export function LiveShow() {
  const messages = [
    {u:'@sara_kw',m:'Is this authentic? 🧐',t:''},
    {u:'@bid_master',m:'Going in at 2k 💪',t:''},
    {u:'@luxe_q8',m:'Such a beautiful piece ❤️',t:''},
    {u:'@watches99',m:'Do you ship to Qatar?',t:''},
    {u:'@ahmed_bids',m:"2100!! Let's go 🔥🔥",t:''},
  ];
  return (
    <div style={{width:390,height:844,background:'#000',fontFamily:"'Inter',system-ui,sans-serif",overflow:'hidden',position:'relative',display:'flex',flexDirection:'column'}}>
      {/* Video bg */}
      <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,#0a1628 0%,#1a2a3a 40%,#0a1628 100%)',display:'flex',alignItems:'center',justifyContent:'center'}}>
        <div style={{fontSize:100,opacity:0.3}}>⌚</div>
      </div>
      {/* Status bar */}
      <div style={{position:'relative',zIndex:10,height:44,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 16px'}}>
        <span style={{fontSize:11,fontWeight:600,color:'#fff'}}>9:41</span>
        <div style={{display:'flex',gap:6}}><span style={{fontSize:10,color:'#fff'}}>●●●●</span><span style={{fontSize:10,color:'#fff'}}>📶</span><span style={{fontSize:10,color:'#fff'}}>🔋</span></div>
      </div>
      {/* Top bar */}
      <div style={{position:'relative',zIndex:10,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 12px 8px'}}>
        <div style={{display:'flex',alignItems:'center',gap:8}}>
          <div style={{width:36,height:36,borderRadius:18,border:'2px solid #EF4444',background:'#1B2D4F',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:700,fontSize:13}}>MK</div>
          <div>
            <div style={{fontSize:13,fontWeight:700,color:'#fff'}}>@mk_watches</div>
            <div style={{display:'flex',gap:4,alignItems:'center'}}>
              <div style={{background:'#EF4444',borderRadius:3,padding:'1px 5px'}}><span style={{fontSize:8,fontWeight:700,color:'#fff'}}>LIVE</span></div>
              <span style={{fontSize:11,color:'rgba(255,255,255,0.7)'}}>👁 412</span>
            </div>
          </div>
          <div style={{background:'rgba(255,255,255,0.15)',borderRadius:20,padding:'4px 10px',cursor:'pointer'}}><span style={{fontSize:11,color:'#fff',fontWeight:500}}>+ Follow</span></div>
        </div>
        <span style={{fontSize:20,cursor:'pointer',color:'#fff'}}>✕</span>
      </div>
      {/* Bid overlay */}
      <div style={{position:'relative',zIndex:10,margin:'0 12px',background:'rgba(27,45,79,0.85)',backdropFilter:'blur(8px)',borderRadius:14,padding:'10px 14px',marginBottom:8}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
          <div>
            <div style={{fontSize:11,color:'rgba(255,255,255,0.6)'}}>Rolex Submariner 41mm</div>
            <div style={{fontSize:22,fontWeight:800,color:'#FF8247'}}>KWD 1,850</div>
            <div style={{fontSize:11,color:'rgba(255,255,255,0.5)'}}>14 bids · Winning: @fahad_kw</div>
          </div>
          <div style={{textAlign:'right'}}>
            <div style={{fontSize:11,color:'rgba(255,255,255,0.6)'}}>Time left</div>
            <div style={{fontSize:22,fontWeight:800,color:'#fff',fontVariantNumeric:'tabular-nums'}}>01:22</div>
          </div>
        </div>
        <div style={{display:'flex',gap:8}}>
          <div style={{flex:1,background:'#FF8247',borderRadius:10,height:38,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
            <span style={{fontSize:13,fontWeight:700,color:'#000'}}>Bid KWD 1,900</span>
          </div>
          <div style={{background:'rgba(255,255,255,0.15)',borderRadius:10,height:38,padding:'0 12px',display:'flex',alignItems:'center',cursor:'pointer'}}>
            <span style={{fontSize:12,color:'#fff'}}>Buy KWD 2,200</span>
          </div>
        </div>
      </div>
      {/* Chat */}
      <div style={{flex:1,position:'relative',zIndex:10,padding:'0 12px',display:'flex',flexDirection:'column',justifyContent:'flex-end',gap:4,paddingBottom:4}}>
        {messages.map((msg,i)=>(
          <div key={i} style={{display:'flex',gap:6,alignItems:'flex-start',opacity:i<2?0.5:i<4?0.8:1}}>
            <div style={{width:22,height:22,borderRadius:11,background:'rgba(255,255,255,0.2)',flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',fontSize:10,color:'#fff'}}>👤</div>
            <div style={{background:'rgba(0,0,0,0.4)',borderRadius:10,padding:'4px 8px',maxWidth:260}}>
              <span style={{fontSize:10,fontWeight:700,color:'#FF8247',marginRight:4}}>{msg.u}</span>
              <span style={{fontSize:12,color:'rgba(255,255,255,0.9)'}}>{msg.m}</span>
            </div>
          </div>
        ))}
      </div>
      {/* Chat input */}
      <div style={{position:'relative',zIndex:10,display:'flex',gap:8,padding:'8px 12px 28px',alignItems:'center'}}>
        <div style={{flex:1,background:'rgba(255,255,255,0.12)',borderRadius:20,height:38,display:'flex',alignItems:'center',padding:'0 14px'}}>
          <span style={{fontSize:13,color:'rgba(255,255,255,0.4)'}}>Say something…</span>
        </div>
        <span style={{fontSize:20}}>❤️</span>
        <span style={{fontSize:20}}>🔥</span>
        <span style={{fontSize:20}}>😮</span>
      </div>
    </div>
  );
}
