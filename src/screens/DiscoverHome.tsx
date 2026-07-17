export function DiscoverHome() {
  const live = [
    {user:'@luxe_kw',title:'Rolex Day-Date',viewers:412,bid:'KWD 1,850'},
    {user:'@bags_queen',title:'LV Neverfull MM',viewers:238,bid:'KWD 620'},
    {user:'@gadgets_me',title:'iPhone 16 Pro Max',viewers:891,bid:'KWD 380'},
  ];
  const flash = [
    {title:'Chanel No.5 Set',time:'04:12',price:'KWD 85'},
    {title:'Nike Air Jordan 1',time:'11:40',price:'KWD 55'},
    {title:'Dyson V15',time:'02:55',price:'KWD 145'},
  ];
  return (
    <div style={{width:390,height:844,background:'#FAF9F6',fontFamily:"'Inter',system-ui,sans-serif",overflow:'hidden',display:'flex',flexDirection:'column'}}>
      {/* Status bar */}
      <div style={{height:44,background:'#FAF9F6',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 20px'}}>
        <span style={{fontSize:12,fontWeight:600}}>9:41</span>
        <div style={{display:'flex',gap:6}}><span style={{fontSize:11}}>●●●●</span><span style={{fontSize:11}}>📶</span><span style={{fontSize:11}}>🔋</span></div>
      </div>
      {/* Header */}
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 16px 10px'}}>
        <div>
          <div style={{fontSize:13,color:'#9CA3AF'}}>Good evening 👋</div>
          <div style={{fontSize:20,fontWeight:800,color:'#111827'}}>Discover</div>
        </div>
        <div style={{display:'flex',gap:10,alignItems:'center'}}>
          <div style={{width:36,height:36,borderRadius:10,background:'#F0F3F7',display:'flex',alignItems:'center',justifyContent:'center',fontSize:16}}>🔔</div>
          <div style={{width:36,height:36,borderRadius:18,background:'linear-gradient(135deg,#FF8247,#1B2D4F)',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:700,fontSize:13}}>MK</div>
        </div>
      </div>
      {/* Search */}
      <div style={{margin:'0 16px 12px',height:40,background:'#F0F3F7',borderRadius:20,display:'flex',alignItems:'center',padding:'0 14px',gap:8}}>
        <span style={{color:'#9CA3AF',fontSize:15}}>🔍</span>
        <span style={{color:'#9CA3AF',fontSize:14}}>Search auctions, shows, items…</span>
      </div>
      {/* LIVE section */}
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0 16px',marginBottom:8}}>
        <div style={{display:'flex',alignItems:'center',gap:6}}>
          <div style={{background:'#EF4444',borderRadius:4,padding:'2px 7px'}}><span style={{fontSize:10,fontWeight:700,color:'#fff',letterSpacing:1}}>LIVE</span></div>
          <span style={{fontSize:14,fontWeight:700,color:'#111827'}}>Happening Now</span>
        </div>
        <span style={{fontSize:13,color:'#FF8247',fontWeight:500}}>See all</span>
      </div>
      {/* Live cards */}
      <div style={{display:'flex',gap:10,padding:'0 16px',overflowX:'auto',marginBottom:14}}>
        {live.map((l,i)=>(
          <div key={i} style={{minWidth:150,borderRadius:16,overflow:'hidden',position:'relative',background:'#1B2D4F',cursor:'pointer'}}>
            <div style={{height:96,background:`linear-gradient(160deg,#${['1a3a5c','2d1b4f','1a2d3a'][i]},#${['0F1923','0F1923','0F1923'][i]})`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:32}}>
              {['⌚','👜','📱'][i]}
            </div>
            <div style={{padding:'8px 10px'}}>
              <div style={{fontSize:11,color:'rgba(255,255,255,0.6)',marginBottom:2}}>{l.user}</div>
              <div style={{fontSize:12,fontWeight:600,color:'#fff',marginBottom:4}}>{l.title}</div>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <span style={{fontSize:10,color:'rgba(255,255,255,0.5)'}}>👁 {l.viewers}</span>
                <span style={{fontSize:10,fontWeight:700,color:'#FF8247'}}>{l.bid}</span>
              </div>
            </div>
            <div style={{position:'absolute',top:8,right:8,background:'#EF4444',borderRadius:4,padding:'1px 5px'}}>
              <span style={{fontSize:8,fontWeight:700,color:'#fff'}}>LIVE</span>
            </div>
          </div>
        ))}
      </div>
      {/* Flash sales */}
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0 16px',marginBottom:8}}>
        <div style={{display:'flex',alignItems:'center',gap:6}}>
          <span style={{fontSize:14}}>⚡</span>
          <span style={{fontSize:14,fontWeight:700,color:'#111827'}}>Flash Sales</span>
        </div>
        <span style={{fontSize:13,color:'#FF8247',fontWeight:500}}>See all</span>
      </div>
      <div style={{display:'flex',gap:10,padding:'0 16px',marginBottom:16,overflowX:'auto'}}>
        {flash.map((f,i)=>(
          <div key={i} style={{minWidth:130,background:'#FFF',borderRadius:14,overflow:'hidden',border:'1px solid #E5E4E0',cursor:'pointer'}}>
            <div style={{height:72,background:['#FFF7ED','#ECFDF5','#EEF2FF'][i],display:'flex',alignItems:'center',justifyContent:'center',fontSize:28}}>
              {['🌸','👟','🌀'][i]}
            </div>
            <div style={{padding:'8px 10px'}}>
              <div style={{fontSize:11,fontWeight:600,color:'#111827',marginBottom:4}}>{f.title}</div>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <span style={{fontSize:11,color:'#EF4444',fontWeight:700}}>⏱ {f.time}</span>
                <span style={{fontSize:11,fontWeight:700,color:'#FF8247'}}>{f.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Trending */}
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0 16px',marginBottom:8}}>
        <span style={{fontSize:14,fontWeight:700,color:'#111827'}}>🔥 Trending Auctions</span>
        <span style={{fontSize:13,color:'#FF8247',fontWeight:500}}>See all</span>
      </div>
      <div style={{display:'flex',gap:12,padding:'0 16px',overflowX:'auto'}}>
        {['Cartier Love Ring','Hermes Scarf','Bose QC45'].map((t,i)=>(
          <div key={i} style={{minWidth:120,background:'#FFF',borderRadius:14,padding:10,border:'1px solid #E5E4E0',cursor:'pointer'}}>
            <div style={{height:70,borderRadius:8,background:['#FEF3C7','#FCE7F3','#E0E7FF'][i],display:'flex',alignItems:'center',justifyContent:'center',fontSize:26,marginBottom:6}}>
              {['💍','🧣','🎧'][i]}
            </div>
            <div style={{fontSize:11,fontWeight:600,color:'#111827',marginBottom:4}}>{t}</div>
            <div style={{fontSize:12,fontWeight:700,color:'#FF8247'}}>KWD {[450,125,89][i]}</div>
          </div>
        ))}
      </div>
      {/* Bottom nav */}
      <div style={{flex:1}}/>
      <div style={{height:60,background:'#FFF',borderTop:'1px solid #F0F3F7',display:'flex',alignItems:'center',justifyContent:'space-around',padding:'0 10px'}}>
        {[['🏠','Home'],['🛍','Market'],['📹','Live'],['🏷','Sell'],['👤','Profile']].map(([e,l],i)=>(
          <div key={i} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:2,cursor:'pointer'}}>
            <span style={{fontSize:20}}>{e}</span>
            <span style={{fontSize:10,color:i===0?'#FF8247':'#9CA3AF',fontWeight:i===0?600:400}}>{l}</span>
          </div>
        ))}
      </div>
      <div style={{height:20}}/>
    </div>
  );
}
