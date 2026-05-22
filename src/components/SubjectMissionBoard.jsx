
export default function SubjectMissionBoard(){

  const missions = [
    'Complete 2 chemistry simulations',
    'Score above 90% in physics',
    'Solve trigonometry challenge',
    'Practice biology revision'
  ]

  return(
    <div style={{
      marginTop:'50px',
      background:'#081120',
      padding:'35px',
      borderRadius:'30px'
    }}>

      <h2 style={{fontSize:'50px'}}>
        🎯 AI Daily Missions
      </h2>

      {missions.map((mission,index)=>(
        <div key={index} style={{
          marginTop:'18px',
          background:'#0f172a',
          padding:'22px',
          borderRadius:'18px',
          fontSize:'22px'
        }}>
          ✅ {mission}
        </div>
      ))}

    </div>
  )
}
