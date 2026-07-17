const items = [
  {e:'⌚',title:'Rolex Submariner',cat:'Watches',price:'KWD 2,450',bids:14,time:'2h 15m',hot:true},
  {e:'👜',title:'Chanel Classic Flap',cat:'Bags',price:'KWD 1,820',bids:9,time:'4h 50m',hot:false},
  {e:'💍',title:'Cartier Love Bracelet',cat:'Jewelry',price:'KWD 980',bids:6,time:'1h 05m',hot:true},
  {e:'📱',title:'iPhone 16 Pro 256GB',cat:'Electronics',price:'KWD 320',bids:21,time:'0h 40m',hot:false},
  {e:'🧣',title:'Hermès Cashmere Scarf',cat:'Fashion',price:'KWD 285',bids:3,time:'5h 30m',hot:false},
  {e:'🎧',title:'AirPods Pro 2nd Gen',cat:'Electronics',price:'KWD 65',bids:18,time:'0h 22m',hot:true},
];
export function Marketplace() {
  const cats = ['All','Watches','Bags','Jewelry','Electronics','Fashion','Art'];
  return (
    <div style={{width:390,height:844,background:'#FAF9F6',fontFamily:"'Inter',system-ui,sans-serif",overflow:'hidden',display:'flex',flexDirection:'column'}}>
      <div style={{height:44}}/>
      <div style={{padding:'0 16px 8px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <span style={{fontSize:20,fontWeight:800,color:'#111827'}}>Marketplace</span>
        <div style={{display:'flex',gap:8}}>
          <div style={{width:36,height:36,background:'#F0F3F7',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:15,cursor:'pointer'}}>🔍</div>
          <div style={{width:36,height:36,background:'#F0F3F7',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:15,cursor:'pointer'}}>⚙️</div>
        </div>
      </div>
      {/* Categories */}
      <div style={{display:'flex',gap:8,padding:'0 16px',overflowX:'auto',marginBottom:12,paddingBottom:4}}>
        {cats.map((c,i)=>(
          <div key={i} style={{whiteSpace:'nowrap',padding:'6px 14px',borderRadius:20,background:i===0?'#FF8247':'#F0F3F7',cursor:'pointer'}}>
            <span style={{fontSize:13,fontWeight:i===0?600:400,color:i===0?'#fff':'#6B7280'}}>{c}</span>
          </div>
        ))}
      </div>
      {/* Sort bar */}
      <div style={{display:'flex',gap:8,padding:'0 16px',marginBottom:12}}>
        <span style={{fontSize:12,color:'#6B7280'}}>264 items ·</span>
        <span style={{fontSize:12,color:'#FF8247',fontWeight:600}}>Ending soon ▾</span>
        <div style={{flex:1}}/>
        <span style={{fontSize:12,color:'#6B7280'}}>⊞ Grid</span>
      </div>
      {/* Grid */}
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,padding:'0 16px',overflowY:'auto',flex:1}}>
        {items.map((it,i)=>(
          <div key={i} style={{background:'#FFF',borderRadius:14,overflow:'hidden',border:'1px solid #E5E4E0',cursor:'pointer',position:'relative'}}>
            <div style={{height:100,background:['#FEF3C7','#FCE7F3','#FDE8FF','#E0E7FF','#ECFDF5','#FFF7ED'][i],display:'flex',alignItems:'center',justifyContent:'center',fontSize:40}}>
              {it.e}
            </div>
            {it.hot&&<div style={{position:'absolute',top:8,right:8,background:'#EF4444',borderRadius:4,padding:'2px 5px'}}><span style={{fontSize:8,fontWeight:700,color:'#fff'}}>HOT</span></div>}
            <div style={{padding:'8px 10px'}}>
              <div style={{fontSize:10,color:'#9CA3AF',marginBottom:2}}>{it.cat}</div>
              <div style={{fontSize:12,fontWeight:600,color:'#111827',marginBottom:4}}>{it.title}</div>
              <div style={{fontSize:13,fontWeight:700,color:'#FF8247',marginBottom:3}}>{it.price}</div>
              <div style={{display:'flex',justifyContent:'space-between'}}>
                <span style={{fontSize:10,color:'#9CA3AF'}}>{it.bids} bids</span>
                <span style={{fontSize:10,color:'#EF4444'}}>⏱ {it.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Bottom nav */}
      <div style={{height:60,background:'#FFF',borderTop:'1px solid #F0F3F7',display:'flex',alignItems:'center',justifyContent:'space-around',padding:'0 10px',flexShrink:0}}>
        {[['🏠','Home'],['🛍','Market'],['📹','Live'],['🏷','Sell'],['👤','Profile']].map(([e,l],i)=>(
          <div key={i} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:2,cursor:'pointer'}}>
            <span style={{fontSize:20}}>{e}</span>
            <span style={{fontSize:10,color:i===1?'#FF8247':'#9CA3AF',fontWeight:i===1?600:400}}>{l}</span>
          </div>
        ))}
      </div>
      <div style={{height:20,background:'#FFF'}}/>
    </div>
  );
}
