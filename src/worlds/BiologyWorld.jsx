
export default function BiologyWorld(){
  return(
    <div style={{padding:'40px',minHeight:'100vh',background:'black',color:'white'}}>
      <h1 style={{fontSize:'70px'}}>🧬 Biology Planet</h1>

      <div style={card}>❤️ Heartbeat Animation</div>
      <div style={card}>🫁 Respiratory System</div>
      <div style={card}>🧫 Cell Division Simulation</div>
    </div>
  )
}

const card = {
  marginTop:'25px',
  background:'#0f172a',
  padding:'30px',
  borderRadius:'25px',
  fontSize:'28px'
}
