
export default function FutureFeatures(){

  const features = [
    '🎮 Multiplayer Quiz Battles',
    '🧪 Virtual Science Labs',
    '🤖 AI Voice Teacher',
    '🌍 Global Leaderboards',
    '⚡ Real Physics Simulations',
    '🧬 Biology Animations',
    '📈 Adaptive AI Analytics',
    '🚀 Gamified Missions'
  ]

  return(
    <div style={{marginTop:'50px',background:'#081120',padding:'35px',borderRadius:'30px'}}>

      <h2 style={{fontSize:'50px',marginBottom:'25px'}}>
        🚀 Innovation Features
      </h2>

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',
        gap:'20px'
      }}>

        {features.map((feature,index)=>(
          <div key={index} style={{
            background:'#0f172a',
            padding:'24px',
            borderRadius:'20px',
            fontSize:'24px'
          }}>
            {feature}
          </div>
        ))}

      </div>

    </div>
  )
}
