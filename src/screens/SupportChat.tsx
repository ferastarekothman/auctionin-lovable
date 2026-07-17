export function SupportChat() {
  const messages = [
    {from:'bot',msg:"Hi Mohammed 👋 I'm AuctioNin Support. How can I help you today?",time:'2:10 PM'},
    {from:'user',msg:"I won a bid but haven't received my shipping info yet",time:'2:11 PM'},
    {from:'bot',msg:"I can help with that! Can you share the order ID or item name?",time:'2:11 PM'},
    {from:'user',msg:"It's the Rolex Submariner, order from 2 days ago",time:'2:12 PM'},
    {from:'bot',msg:"Found it! Order #AUC-8821. The seller has been notified and has 24 hours to provide tracking. You'll get a push notification once they do.",time:'2:12 PM'},
  ];
  const quickReplies = ['Track my order','Payment issue','Report a seller','How does bidding work?'];
  return (
    <div style={{width:390,height:844,background:'#FAF9F6',fontFamily:"'Inter',system-ui,sans-serif",overflow:'hidden',display:'flex',flexDirection:'column'}}>
      <div style={{height:44}}/>
      {/* Header */}
      <div style={{display:'flex',alignItems:'center',gap:10,padding:'0 16px',paddingBottom:12,borderBottom:'1px solid #E5E4E0'}}>
        <span style={{fontSize:24,color:'#111827'}}>‹</span>
        <div style={{width:36,height:36,borderRadius:18,background:'linear-gradient(135deg,#FF8247,#1B2D4F)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:16}}>🤖</div>
        <div style={{flex:1}}>
          <div style={{fontSize:14,fontWeight:700,color:'#111827'}}>AuctioNin Support</div>
          <div style={{display:'flex',alignItems:'center',gap:4}}>
            <div style={{width:6,height:6,borderRadius:3,background:'#059669'}}/>
            <span style={{fontSize:11,color:'#059669'}}>Online now</span>
          </div>
        </div>
        <div style={{width:32,height:32,background:'#F0F3F7',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,cursor:'pointer'}}>☎️</div>
      </div>
      {/* Messages */}
      <div style={{flex:1,overflowY:'auto',padding:'14px 16px',display:'flex',flexDirection:'column',gap:10}}>
        {messages.map((m,i)=>(
          <div key={i} style={{display:'flex',justifyContent:m.from==='user'?'flex-end':'flex-start',gap:6}}>
            {m.from==='bot'&&<div style={{width:28,height:28,borderRadius:14,background:'linear-gradient(135deg,#FF8247,#1B2D4F)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,flexShrink:0,marginTop:2}}>🤖</div>}
            <div>
              <div style={{maxWidth:250,padding:'10px 12px',borderRadius:m.from==='user'?'16px 4px 16px 16px':'4px 16px 16px 16px',background:m.from==='user'?'#FF8247':'#FFF',border:m.from==='bot'?'1px solid #E5E4E0':undefined}}>
                <span style={{fontSize:13,color:m.from==='user'?'#fff':'#111827',lineHeight:1.5}}>{m.msg}</span>
              </div>
              <div style={{fontSize:10,color:'#9CA3AF',marginTop:3,textAlign:m.from==='user'?'right':'left'}}>{m.time}</div>
            </div>
          </div>
        ))}
        {/* Quick replies */}
        <div>
          <div style={{fontSize:11,color:'#9CA3AF',marginBottom:6}}>Suggested replies</div>
          <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
            {quickReplies.map((q,i)=>(
              <div key={i} style={{padding:'6px 12px',borderRadius:20,border:'1px solid #FF8247',cursor:'pointer'}}>
                <span style={{fontSize:12,color:'#FF8247',fontWeight:500}}>{q}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Input */}
      <div style={{padding:'10px 16px 28px',borderTop:'1px solid #E5E4E0',display:'flex',gap:10,alignItems:'center',background:'#FFF'}}>
        <div style={{flex:1,height:40,background:'#F0F3F7',borderRadius:20,display:'flex',alignItems:'center',padding:'0 14px'}}>
          <span style={{fontSize:13,color:'#9CA3AF'}}>Type a message…</span>
        </div>
        <div style={{width:40,height:40,borderRadius:20,background:'#FF8247',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
          <span style={{fontSize:16,color:'#fff'}}>➤</span>
        </div>
      </div>
    </div>
  );
}
