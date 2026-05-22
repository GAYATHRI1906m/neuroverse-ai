
import VoiceTutor from '../components/VoiceTutor'
import Leaderboard from '../components/Leaderboard'
import DailyMissions from '../components/DailyMissions'

export default function Profile(){

  return(
    <div style={{
      minHeight:'100vh',
      background:'black',
      color:'white',
      padding:'40px'
    }}>

      <h1 style={{fontSize:'70px'}}>
        👨‍🚀 Student Profile
      </h1>

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))',
        gap:'20px',
        marginTop:'40px'
      }}>

        <div style={card}>
          <h2>🔥 XP</h2>
          <p>1200</p>
        </div>

        <div style={card}>
          <h2>🏆 Rank</h2>
          <p>Scientist</p>
        </div>

        <div style={card}>
          <h2>⚡ Streak</h2>
          <p>12 Days</p>
        </div>

      </div>

      <DailyMissions />

      <Leaderboard />

      <VoiceTutor />

    </div>
  )
}

const card = {
  background:'#0f172a',
  padding:'30px',
  borderRadius:'25px',
  fontSize:'28px'
}
