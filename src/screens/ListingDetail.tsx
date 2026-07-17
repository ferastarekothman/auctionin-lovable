export function ListingDetail() {
  const bids = [
    {user:'@fahad_kw',time:'2 min ago',amount:'KWD 1,850'},
    {user:'@luxe_buyer',time:'5 min ago',amount:'KWD 1,820'},
    {user:'@collector99',time:'9 min ago',amount:'KWD 1,750'},
  ];
  return (
    <div style={{width:390,height:844,background:'#FAF9F6',fontFamily:"'Inter',system-ui,sans-serif",overflow:'hidden',display:'flex',flexDirection:'column'}}>
      <div style={{height:44}}/>
      {/* Header */}
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 16px 10px'}}>
        <span style={{fontSize:28,color:'#111827'}}>‹</span>
        <span style={{fontSize:15,fontWeight:700,color:'#111827'}}>Auction Detail</span>
        <div style={{display:'flex',gap:8}}><span style={{fontSize:18}}>🔗</span><span style={{fontSize:18}}>🤍</span></div>
      </div>
      {/* Image */}
      <div style={{height:200,margin:'0 16px',background:'linear-gradient(135deg,#FEF3C7,#FDE8FF)',borderRadius:20,display:'flex',alignItems:'center',justifyContent:'center',fontSize:80,marginBottom:14,position:'relative',overflow:'hidden'}}>
        ⌚
        <div style={{position:'absolute',top:12,left:12,background:'#EF4444',borderRadius:6,padding:'4px 8px'}}><span style={{fontSize:10,fontWeight:700,color:'#fff'}}>LIVE AUCTION</span></div>
        <div style={{position:'absolute',bottom:12,right:12,background:'rgba(0,0,0,0.55)',borderRadius:10,padding:'4px 10px'}}><span style={{fontSize:11,color:'#fff'}}>1 of 4 photos</span></div>
      </div>
      {/* Details */}
      <div style={{padding:'0 16px'}}>
        <div style={{fontSize:11,color:'#9CA3AF',marginBottom:2}}>WATCHES · PRE-OWNED</div>
        <div style={{fontSize:18,fontWeight:700,color:'#111827',marginBottom:6}}>Rolex Submariner 41mm</div>
        <div style={{display:'flex',gap:6,alignItems:'center',marginBottom:12}}>
          <div style={{width:22,height:22,borderRadius:11,background:'linear-gradient(135deg,#FF8247,#1B2D4F)',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontSize:9,fontWeight:700}}>MK</div>
          <span style={{fontSize:12,color:'#6B7280'}}>@mk_watches</span>
          <span style={{fontSize:12,color:'#9CA3AF'}}>·  ⭐ 4.9  (312)</span>
        </div>
        {/* Bid area */}
        <div style={{background:'#1B2D4F',borderRadius:16,padding:'12px 16px',marginBottom:14}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
            <div>
              <div style={{fontSize:11,color:'rgba(255,255,255,0.5)',marginBottom:2}}>Current Bid</div>
              <div style={{fontSize:24,fontWeight:800,color:'#FF8247'}}>KWD 1,850</div>
              <div style={{fontSize:11,color:'rgba(255,255,255,0.5)'}}>14 bids · 1h 22m left</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontSize:11,color:'rgba(255,255,255,0.5)',marginBottom:2}}>Min Increment</div>
              <div style={{fontSize:15,fontWeight:600,color:'#fff'}}>+KWD 50</div>
            </div>
          </div>
          <div style={{background:'#FF8247',borderRadius:12,height:44,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
            <span style={{fontSize:15,fontWeight:700,color:'#000'}}>Place Bid: KWD 1,900</span>
          </div>
        </div>
        {/* Buy Now */}
        <div style={{border:'1.5px solid #FF8247',borderRadius:12,height:40,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:14,cursor:'pointer'}}>
          <span style={{fontSize:13,fontWeight:600,color:'#FF8247'}}>Buy Now · KWD 2,200</span>
        </div>
        {/* Bids */}
        <div style={{fontSize:13,fontWeight:700,color:'#111827',marginBottom:8}}>Bid History</div>
        {bids.map((b,i)=>(
          <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8,opacity:i>0?0.6:1}}>
            <div style={{display:'flex',gap:8,alignItems:'center'}}>
              <div style={{width:28,height:28,borderRadius:14,background:'#F0F3F7',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12}}>👤</div>
              <div><div style={{fontSize:12,fontWeight:600,color:'#111827'}}>{b.user}</div><div style={{fontSize:10,color:'#9CA3AF'}}>{b.time}</div></div>
            </div>
            <span style={{fontSize:13,fontWeight:700,color:i===0?'#FF8247':'#6B7280'}}>{b.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
