
const missions = [
  'Complete 2 quizzes',
  'Score above 80%',
  'Revise weak topic',
  'Complete chemistry simulation'
]

export default function DailyMissions(){

  return(
    <div style={{
      background:'#0f172a',
      padding:'30px',
      borderRadius:'25px',
      marginTop:'30px'
    }}>

      <h2 style={{fontSize:'40px'}}>🚀 Daily Missions</h2>

      {missions.map((mission,index)=>(
        <div
          key={index}
          style={{
            marginTop:'15px',
            background:'#1e293b',
            padding:'18px',
            borderRadius:'18px'
          }}
        >
          ✅ {mission}
        </div>
      ))}

    </div>
  )
}
