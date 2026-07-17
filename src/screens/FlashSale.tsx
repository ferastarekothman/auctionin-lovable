export function FlashSale() {
  const items = [
    {e:'🌸',title:'Chanel No.5 EDP Set',orig:'KWD 120',sale:'KWD 85',off:'-29%'},
    {e:'👟',title:'Nike Air Jordan 1 Retro',orig:'KWD 75',sale:'KWD 55',off:'-27%'},
    {e:'🌀',title:'Dyson V15 Detect Abs',orig:'KWD 195',sale:'KWD 145',off:'-26%'},
    {e:'📷',title:'Sony ZV-E10 Camera',orig:'KWD 150',sale:'KWD 110',off:'-27%'},
  ];
  return (
    <div style={{width:390,height:844,background:'#FAF9F6',fontFamily:"'Inter',system-ui,sans-serif",overflow:'hidden',display:'flex',flexDirection:'column'}}>
      <div style={{height:44}}/>
      {/* Flash banner */}
      <div style={{background:'linear-gradient(135deg,#1B2D4F,#0F1923)',padding:'14px 16px',display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
        <div>
          <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:2}}>
            <span style={{fontSize:16}}>⚡</span>
            <span style={{fontSize:16,fontWeight:800,color:'#FF8247',letterSpacing:1}}>FLASH SALE</span>
          </div>
          <span style={{fontSize:12,color:'rgba(255,255,255,0.6)'}}>Limited time · Limited stock</span>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{fontSize:11,color:'rgba(255,255,255,0.5)',marginBottom:2}}>Ends in</div>
          <div style={{fontSize:26,fontWeight:800,color:'#fff',fontVariantNumeric:'tabular-nums'}}>02:44:15</div>
        </div>
      </div>
      {/* Progress */}
      <div style={{padding:'0 16px',marginBottom:14}}>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:4}}>
          <span style={{fontSize:12,color:'#6B7280'}}>🔥 78% claimed</span>
          <span style={{fontSize:12,color:'#EF4444',fontWeight:600}}>22% left!</span>
        </div>
        <div style={{height:6,background:'#E5E4E0',borderRadius:3}}>
          <div style={{width:'78%',height:6,background:'linear-gradient(90deg,#FF8247,#EF4444)',borderRadius:3}}/>
        </div>
      </div>
      {/* Items */}
      <div style={{flex:1,overflowY:'auto',padding:'0 16px',display:'flex',flexDirection:'column',gap:10}}>
        {items.map((it,i)=>(
          <div key={i} style={{background:'#FFF',borderRadius:16,padding:12,border:'1px solid #E5E4E0',display:'flex',gap:12,alignItems:'center',cursor:'pointer'}}>
            <div style={{width:72,height:72,borderRadius:12,background:['#FFF7ED','#ECFDF5','#EEF2FF','#FEF3C7'][i],flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',fontSize:36}}>
              {it.e}
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:600,color:'#111827',marginBottom:4}}>{it.title}</div>
              <div style={{display:'flex',gap:6,alignItems:'center',marginBottom:6}}>
                <span style={{fontSize:15,fontWeight:700,color:'#FF8247'}}>{it.sale}</span>
                <span style={{fontSize:12,color:'#9CA3AF',textDecoration:'line-through'}}>{it.orig}</span>
                <span style={{fontSize:10,fontWeight:700,color:'#fff',background:'#EF4444',borderRadius:4,padding:'1px 5px'}}>{it.off}</span>
              </div>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <div style={{display:'flex',alignItems:'center',gap:3}}>
                  <div style={{height:4,width:60,background:'#E5E4E0',borderRadius:2}}>
                    <div style={{height:4,width:[80,40,60,20][i]+'%',background:'#FF8247',borderRadius:2}}/>
                  </div>
                  <span style={{fontSize:10,color:'#9CA3AF'}}>{[4,9,6,14][i]} left</span>
                </div>
                <div style={{background:'#1B2D4F',borderRadius:8,padding:'5px 10px',cursor:'pointer'}}>
                  <span style={{fontSize:12,fontWeight:600,color:'#fff'}}>Buy Now</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{height:20}}/>
    </div>
  );
}
