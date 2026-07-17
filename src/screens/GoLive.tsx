export function GoLive() {
  return (
    <div style={{width:390,height:844,background:'#0F1923',fontFamily:"'Inter',system-ui,sans-serif",overflow:'hidden',display:'flex',flexDirection:'column'}}>
      <div style={{height:44}}/>
      {/* Camera preview */}
      <div style={{position:'relative',height:220,margin:'0 16px',borderRadius:20,overflow:'hidden',background:'linear-gradient(160deg,#1a2a3a,#0F1923)',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:14}}>
        <div style={{textAlign:'center'}}>
          <div style={{fontSize:48,marginBottom:6}}>📷</div>
          <div style={{fontSize:12,color:'rgba(255,255,255,0.4)'}}>Camera preview</div>
        </div>
        <div style={{position:'absolute',top:12,right:12,background:'rgba(0,0,0,0.5)',borderRadius:8,padding:'4px 8px',display:'flex',gap:4,alignItems:'center'}}>
          <div style={{width:6,height:6,borderRadius:3,background:'#EF4444'}}/>
          <span style={{fontSize:10,color:'#fff'}}>READY</span>
        </div>
        <div style={{position:'absolute',bottom:12,left:12,display:'flex',gap:8}}>
          <div style={{background:'rgba(255,255,255,0.15)',borderRadius:8,padding:'4px 8px'}}><span style={{fontSize:11,color:'#fff'}}>🎙 Mic</span></div>
          <div style={{background:'rgba(255,255,255,0.15)',borderRadius:8,padding:'4px 8px'}}><span style={{fontSize:11,color:'#fff'}}>🔄 Flip</span></div>
        </div>
      </div>
      {/* Form */}
      <div style={{flex:1,padding:'0 16px',overflowY:'auto'}}>
        <div style={{color:'rgba(255,255,255,0.85)',fontWeight:700,fontSize:14,marginBottom:10}}>Show Details</div>
        {/* Title */}
        <div style={{background:'rgba(255,255,255,0.07)',border:'1.5px solid rgba(255,255,255,0.12)',borderRadius:12,padding:'10px 14px',marginBottom:10}}>
          <div style={{fontSize:10,color:'rgba(255,255,255,0.4)',marginBottom:3}}>SHOW TITLE</div>
          <div style={{fontSize:14,color:'rgba(255,255,255,0.9)'}}>Luxury Watch Collection Drop 🔥</div>
        </div>
        {/* Category */}
        <div style={{background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:12,padding:'10px 14px',marginBottom:10,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div><div style={{fontSize:10,color:'rgba(255,255,255,0.4)',marginBottom:3}}>CATEGORY</div><div style={{fontSize:14,color:'rgba(255,255,255,0.9)'}}>Watches ⌚</div></div>
          <span style={{color:'rgba(255,255,255,0.4)'}}>›</span>
        </div>
        {/* Items */}
        <div style={{fontSize:13,fontWeight:600,color:'rgba(255,255,255,0.7)',marginBottom:8}}>Items to show (3)</div>
        <div style={{display:'flex',gap:8,overflowX:'auto',marginBottom:14,paddingBottom:4}}>
          {[{e:'⌚',n:'Rolex Sub'},{e:'⌚',n:'AP Royal Oak'},{e:'⌚',n:'Patek 5711'}].map((it,i)=>(
            <div key={i} style={{minWidth:90,background:'rgba(255,255,255,0.08)',borderRadius:12,padding:10,border:'1px solid rgba(255,255,255,0.1)'}}>
              <div style={{fontSize:28,textAlign:'center',marginBottom:4}}>{it.e}</div>
              <div style={{fontSize:10,color:'rgba(255,255,255,0.7)',textAlign:'center'}}>{it.n}</div>
            </div>
          ))}
          <div style={{minWidth:90,background:'rgba(255,130,71,0.12)',borderRadius:12,padding:10,border:'1.5px dashed rgba(255,130,71,0.4)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
            <div style={{textAlign:'center'}}>
              <div style={{fontSize:24,color:'#FF8247',marginBottom:2}}>+</div>
              <div style={{fontSize:10,color:'#FF8247'}}>Add</div>
            </div>
          </div>
        </div>
        {/* Schedule toggle */}
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',background:'rgba(255,255,255,0.05)',borderRadius:12,padding:'10px 14px',marginBottom:14}}>
          <div><div style={{fontSize:13,color:'rgba(255,255,255,0.85)',fontWeight:500}}>Schedule for later</div><div style={{fontSize:11,color:'rgba(255,255,255,0.4)'}}>Go live at a set time</div></div>
          <div style={{width:40,height:22,background:'rgba(255,255,255,0.15)',borderRadius:11,position:'relative'}}><div style={{width:18,height:18,background:'rgba(255,255,255,0.5)',borderRadius:9,position:'absolute',top:2,left:2}}/></div>
        </div>
      </div>
      {/* Go live btn */}
      <div style={{padding:'12px 16px 28px'}}>
        <div style={{background:'#EF4444',borderRadius:16,height:52,display:'flex',alignItems:'center',justifyContent:'center',gap:8,cursor:'pointer'}}>
          <div style={{width:8,height:8,borderRadius:4,background:'#fff'}}/>
          <span style={{fontSize:16,fontWeight:700,color:'#fff',letterSpacing:0.5}}>Go Live Now</span>
        </div>
      </div>
    </div>
  );
}
