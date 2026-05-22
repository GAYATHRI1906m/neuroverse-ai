
export default function CodingWorld(){
  return(
    <div style={{padding:'40px',minHeight:'100vh',background:'black',color:'white'}}>
      <h1 style={{fontSize:'70px'}}>💻 Coding Planet</h1>

      <div style={card}>🤖 AI Coding Tutor</div>
      <div style={card}>🧠 Logic Challenges</div>
      <div style={card}>⚡ Live Coding Missions</div>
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
