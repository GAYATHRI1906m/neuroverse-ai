
export default function PhysicsWorld(){
  return(
    <div style={{padding:'40px',minHeight:'100vh',background:'black',color:'white'}}>
      <h1 style={{fontSize:'70px'}}>⚡ Physics Planet</h1>
      <p style={{marginTop:'20px',fontSize:'22px'}}>
        Gravity simulations, wave interactions, pendulum motion and futuristic experiments.
      </p>

      <div style={card}>🌍 Gravity Simulation</div>
      <div style={card}>📡 Wave Motion</div>
      <div style={card}>⚙ Newton Laws Lab</div>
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
