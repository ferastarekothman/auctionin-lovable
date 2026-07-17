export function OtpVerify() {
  const digits = ['4','7','','','',''];
  return (
    <div style={{width:390,height:844,background:'#FAF9F6',fontFamily:"'Inter',system-ui,sans-serif",overflow:'hidden'}}>
      <div style={{height:44}}/>
      <div style={{padding:'0 20px'}}>
        <div style={{display:'flex',alignItems:'center',marginBottom:20}}>
          <span style={{fontSize:28,color:'#111827',marginRight:12,lineHeight:1}}>‹</span>
          <span style={{fontSize:18,fontWeight:700,color:'#111827'}}>Verification Code</span>
        </div>
        <p style={{fontSize:14,color:'#6B7280',marginBottom:32}}>Sent to +965 9XXX XXXX</p>
        <div style={{display:'flex',gap:10,marginBottom:16,justifyContent:'center'}}>
          {digits.map((d,i)=>(
            <div key={i} style={{width:48,height:60,border:`2px solid ${i===2?'#FF8247':'#E5E4E0'}`,borderRadius:12,background:'#FFF',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,fontWeight:700,color:'#111827',position:'relative'}}>
              {d}
              {i===2&&<div style={{position:'absolute',width:2,height:28,background:'#FF8247',borderRadius:1}}/>}
            </div>
          ))}
        </div>
        <p style={{fontSize:12,color:'#9CA3AF',textAlign:'center',marginBottom:16}}>Auto-verified when all 6 digits entered</p>
        <div style={{display:'flex',justifyContent:'center',marginBottom:28}}>
          <span style={{fontSize:13,color:'#6B7280'}}>Didn't receive it?  </span>
          <span style={{fontSize:13,color:'#FF8247',fontWeight:600,marginLeft:4}}>Resend in 0:47</span>
        </div>
        <div style={{background:'#FF8247',borderRadius:14,height:52,display:'flex',alignItems:'center',justifyContent:'center',opacity:0.3,marginBottom:24}}>
          <span style={{fontSize:15,fontWeight:700,color:'#fff'}}>Verify Code</span>
        </div>
        {/* Numeric keyboard */}
        <div style={{background:'#F0F3F7',borderRadius:16,padding:8}}>
          {[[1,2,3],[4,5,6],[7,8,9],['·',0,'⌫']].map((row,ri)=>(
            <div key={ri} style={{display:'flex',gap:8,marginBottom:ri<3?8:0}}>
              {row.map((k,ki)=>(
                <div key={ki} style={{flex:1,height:52,background:'#FFF',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,fontWeight:300,color:'#111827',cursor:'pointer',border:'0.5px solid #E5E4E0'}}>
                  {k}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
