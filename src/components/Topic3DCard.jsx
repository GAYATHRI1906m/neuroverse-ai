export default function Topic3DCard({topic,description}){

  return(
    <div style={{
      background:'white',
      borderRadius:'20px',
      padding:'20px',
      boxShadow:'0 4px 12px rgba(0,0,0,0.08)',
      border:'1px solid #e2e8f0'
    }}>

      <div style={{
        height:'160px',
        borderRadius:'18px',
        background:'linear-gradient(to bottom right,#93c5fd,#dbeafe)',
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        fontSize:'65px'
      }}>
        🧠
      </div>

      <h3 style={{
        marginTop:'18px',
        fontSize:'28px',
        color:'#1e3a8a'
      }}>
        📘 {topic}
      </h3>

      <p style={{
        marginTop:'12px',
        color:'#475569',
        lineHeight:'1.7',
        fontSize:'16px'
      }}>
        {description}
      </p>

      <div style={{
        marginTop:'18px',
        display:'flex',
        gap:'10px',
        flexWrap:'wrap'
      }}>
        <button style={btn}>🚀 Start Learning</button>
        <button style={btn}>🧪 3D Diagram</button>
        <button style={btn}>🎯 Quiz</button>
      </div>

    </div>
  )
}

const btn = {
  padding:'12px 18px',
  border:'none',
  borderRadius:'14px',
  background:'#2563eb',
  color:'white',
  fontWeight:'700',
  cursor:'pointer'
}
