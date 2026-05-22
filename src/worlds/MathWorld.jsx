
export default function MathWorld(){
  return(
    <div style={{padding:'40px',minHeight:'100vh',background:'black',color:'white'}}>
      <h1 style={{fontSize:'70px'}}>📐 Mathematics Planet</h1>

      <div style={card}>📈 Interactive Graphs</div>
      <div style={card}>🔺 Geometry Universe</div>
      <div style={card}>🌀 Trigonometry Circle</div>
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
