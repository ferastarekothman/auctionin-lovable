export function Notifications() {
  const groups = [
    {
      label:'Today',
      items:[
        {icon:'🔔',title:'You were outbid!',body:'@fahad_kw placed KWD 1,900 on Rolex Sub — bid now',time:'2m',unread:true,accent:'#EF4444'},
        {icon:'💰',title:'Sale confirmed!',body:'Your Chanel No.5 sold for KWD 85. Payout processing.',time:'45m',unread:true,accent:'#059669'},
        {icon:'📹',title:'@luxe_kw is live',body:'Luxury Bag Collection — 412 watching',time:'1h',unread:true,accent:'#FF8247'},
      ]
    },
    {
      label:'Yesterday',
      items:[
        {icon:'⭐',title:'New review received',body:'@sara_me rated your sale 5 stars ★★★★★',time:'18h',unread:false,accent:'#F5C842'},
        {icon:'📦',title:'Order shipped',body:'Your Rolex Submariner is on the way — Track now',time:'22h',unread:false,accent:'#6366F1'},
        {icon:'🎉',title:'Flash Sale starting',body:'Dyson V15 — 26% off · Starts in 5 mins',time:'23h',unread:false,accent:'#FF8247'},
      ]
    }
  ];
  return (
    <div style={{width:390,height:844,background:'#FAF9F6',fontFamily:"'Inter',system-ui,sans-serif",overflow:'hidden',display:'flex',flexDirection:'column'}}>
      <div style={{height:44}}/>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 16px 14px'}}>
        <span style={{fontSize:20,fontWeight:800,color:'#111827'}}>Notifications</span>
        <span style={{fontSize:13,color:'#FF8247',fontWeight:500,cursor:'pointer'}}>Mark all read</span>
      </div>
      {/* Filter pills */}
      <div style={{display:'flex',gap:8,padding:'0 16px',marginBottom:14}}>
        {['All','Bids','Sales','Live','System'].map((f,i)=>(
          <div key={i} style={{padding:'5px 12px',borderRadius:20,background:i===0?'#FF8247':'#F0F3F7',cursor:'pointer'}}>
            <span style={{fontSize:12,fontWeight:i===0?600:400,color:i===0?'#fff':'#6B7280'}}>{f}</span>
          </div>
        ))}
      </div>
      {/* Groups */}
      <div style={{flex:1,overflowY:'auto',padding:'0 16px',display:'flex',flexDirection:'column',gap:4}}>
        {groups.map((g,gi)=>(
          <div key={gi}>
            <div style={{fontSize:11,fontWeight:600,color:'#9CA3AF',marginBottom:8,marginTop:gi>0?16:0}}>{g.label}</div>
            <div style={{display:'flex',flexDirection:'column',gap:6}}>
              {g.items.map((item,i)=>(
                <div key={i} style={{background:'#FFF',borderRadius:14,padding:'10px 12px',border:'1px solid #E5E4E0',display:'flex',gap:10,cursor:'pointer',position:'relative'}}>
                  {item.unread&&<div style={{position:'absolute',top:14,right:12,width:7,height:7,borderRadius:'50%',background:'#FF8247'}}/>}
                  <div style={{width:38,height:38,borderRadius:12,background:item.accent+'1A',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,flexShrink:0}}>{item.icon}</div>
                  <div style={{flex:1,paddingRight:12}}>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:2}}>
                      <span style={{fontSize:13,fontWeight:item.unread?700:500,color:'#111827'}}>{item.title}</span>
                      <span style={{fontSize:10,color:'#9CA3AF',flexShrink:0,marginLeft:8}}>{item.time}</span>
                    </div>
                    <div style={{fontSize:12,color:'#6B7280',lineHeight:1.4}}>{item.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{height:16}}/>
    </div>
  );
}
