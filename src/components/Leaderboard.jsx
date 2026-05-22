
const users = [
  {name:'Alex',xp:4500},
  {name:'Sophia',xp:4200},
  {name:'You',xp:3900},
]

export default function Leaderboard(){

  return(
    <div style={{
      background:'#0f172a',
      padding:'30px',
      borderRadius:'25px',
      marginTop:'30px'
    }}>

      <h2 style={{fontSize:'40px'}}>🏆 Leaderboard</h2>

      {users.map((user,index)=>(
        <div
          key={index}
          style={{
            marginTop:'20px',
            padding:'20px',
            borderRadius:'18px',
            background:'#1e293b',
            display:'flex',
            justifyContent:'space-between'
          }}
        >
          <span>{user.name}</span>
          <span>{user.xp} XP</span>
        </div>
      ))}

    </div>
  )
}
