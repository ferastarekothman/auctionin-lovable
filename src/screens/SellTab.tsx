export function SellTab() {
  return (
    <div style={{width:390,height:844,background:'#FAF9F6',fontFamily:"'Inter',system-ui,sans-serif",overflow:'hidden',display:'flex',flexDirection:'column'}}>
      <div style={{height:44}}/>
      <div style={{padding:'0 16px 12px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <span style={{fontSize:20,fontWeight:800,color:'#111827'}}>Sell</span>
        <div style={{background:'#F0F3F7',borderRadius:10,padding:'4px 10px'}}><span style={{fontSize:12,color:'#6B7280'}}>Seller Hub</span></div>
      </div>
      {/* Mode cards */}
      <div style={{padding:'0 16px',display:'flex',flexDirection:'column',gap:12,flex:1}}>
        {[
          {icon:'📹',title:'Go Live',sub:'Host a live auction show',badge:'Most Popular',color:'#1B2D4F',accent:'#FF8247'},
          {icon:'🏷',title:'List an Item',sub:'Post auction or buy-now listing',badge:'Quick & Easy',color:'#FF8247',accent:'#1B2D4F'},
          {icon:'⚡',title:'Flash Sale',sub:'Time-limited discount deal',badge:'High Conversion',color:'#0F1923',accent:'#FF8247'},
        ].map((m,i)=>(
          <div key={i} style={{background:m.color,borderRadius:20,padding:'18px 20px',cursor:'pointer',position:'relative',overflow:'hidden'}}>
            <div style={{position:'absolute',right:-10,bottom:-10,fontSize:70,opacity:0.1}}>{m.icon}</div>
            <div style={{background:m.accent,borderRadius:6,padding:'2px 8px',display:'inline-block',marginBottom:8}}>
              <span style={{fontSize:10,fontWeight:700,color:m.color==='#FF8247'?'#fff':'#000'}}>{m.badge}</span>
            </div>
            <div style={{display:'flex',alignItems:'center',gap:10}}>
              <span style={{fontSize:32}}>{m.icon}</span>
              <div>
                <div style={{fontSize:17,fontWeight:700,color:'#fff'}}>{m.title}</div>
                <div style={{fontSize:12,color:'rgba(255,255,255,0.65)',marginTop:2}}>{m.sub}</div>
              </div>
              <div style={{marginLeft:'auto',color:'rgba(255,255,255,0.5)',fontSize:18}}>›</div>
            </div>
          </div>
        ))}
        {/* Quick stats */}
        <div style={{background:'#FFF',borderRadius:16,padding:'14px 16px',border:'1px solid #E5E4E0'}}>
          <div style={{fontSize:13,fontWeight:700,color:'#111827',marginBottom:12}}>Your Performance</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:8}}>
            {[['💰','KWD 4,820','Total Earned'],['📦','38','Items Sold'],['⭐','4.9','Rating']].map(([e,v,l],i)=>(
              <div key={i} style={{textAlign:'center'}}>
                <div style={{fontSize:18}}>{e}</div>
                <div style={{fontSize:15,fontWeight:700,color:'#111827'}}>{v}</div>
                <div style={{fontSize:10,color:'#9CA3AF'}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Tips */}
        <div style={{background:'#FFF7ED',borderRadius:14,padding:'12px 14px',border:'1px solid #FED7AA',display:'flex',gap:10}}>
          <span style={{fontSize:18,flexShrink:0}}>💡</span>
          <div>
            <div style={{fontSize:12,fontWeight:600,color:'#92400E',marginBottom:2}}>Tip of the day</div>
            <div style={{fontSize:12,color:'#78350F'}}>Live shows with 10+ items earn 3× more than single listings</div>
          </div>
        </div>
      </div>
      {/* Bottom nav */}
      <div style={{height:60,background:'#FFF',borderTop:'1px solid #F0F3F7',display:'flex',alignItems:'center',justifyContent:'space-around',padding:'0 10px'}}>
        {[['🏠','Home'],['🛍','Market'],['📹','Live'],['🏷','Sell'],['👤','Profile']].map(([e,l],i)=>(
          <div key={i} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:2,cursor:'pointer'}}>
            <span style={{fontSize:20}}>{e}</span>
            <span style={{fontSize:10,color:i===3?'#FF8247':'#9CA3AF',fontWeight:i===3?600:400}}>{l}</span>
          </div>
        ))}
      </div>
      <div style={{height:20,background:'#FFF'}}/>
    </div>
  );
}
