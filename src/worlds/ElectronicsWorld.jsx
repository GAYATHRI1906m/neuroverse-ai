
export default function ElectronicsWorld(){
  return(
    <div style={{padding:'40px',minHeight:'100vh',background:'black',color:'white'}}>
      <h1 style={{fontSize:'70px'}}>🔌 Electronics Planet</h1>

      <div style={card}>💡 LED Circuit Builder</div>
      <div style={card}>🔋 Current Flow Simulation</div>
      <div style={card}>⚙ Resistor Interaction Lab</div>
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
