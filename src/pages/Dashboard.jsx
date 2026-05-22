
import { Link } from 'react-router-dom'

const planets = [
  {emoji:'🧪',name:'Chemistry',route:'/chemistry'},
  {emoji:'⚡',name:'Physics',route:'/chemistry'},
  {emoji:'📐',name:'Mathematics',route:'/chemistry'},
  {emoji:'🧬',name:'Biology',route:'/chemistry'},
  {emoji:'💻',name:'Coding',route:'/chemistry'},
  {emoji:'🔌',name:'Electronics',route:'/chemistry'}
]

export default function Dashboard(){

  return(
    <div style={{
      minHeight:'100vh',
      background:'#020617',
      padding:'40px'
    }}>

      <h1 style={{
        fontSize:'70px',
        fontWeight:'900',
        background:'linear-gradient(to right,#06b6d4,#8b5cf6)',
        WebkitBackgroundClip:'text',
        color:'transparent'
      }}>
        SUBJECT GALAXY
      </h1>

      <div style={{
        display:'flex',
        gap:'20px',
        flexWrap:'wrap',
        marginTop:'30px',
        marginBottom:'40px'
      }}>

        <Link to="/profile">
          <button style={btn}>Profile</button>
        </Link>

        <Link to="/ai-quiz">
          <button style={btn}>AI Quiz</button>
        </Link>

        
        <Link to="/subjects">
          <button style={btn}>All Subjects</button>
        </Link>

        
        <Link to="/interactive-learning">
          <button style={btn}>Interactive Learning</button>
        </Link>

        <Link to="/exam-mode">
          <button style={btn}>Exam Mode</button>
        </Link>

      </div>

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',
        gap:'25px'
      }}>

        {planets.map((planet,index)=>(
          <Link key={index} to={planet.route}>

            <div style={{
              background:'#0f172a',
              border:'1px solid rgba(6,182,212,0.3)',
              borderRadius:'30px',
              padding:'40px',
              textAlign:'center'
            }}>

              <div style={{fontSize:'80px'}}>
                {planet.emoji}
              </div>

              <h2 style={{
                marginTop:'20px',
                fontSize:'34px'
              }}>
                {planet.name}
              </h2>

            </div>

          </Link>
        ))}

      </div>

    </div>
  )
}

const btn = {
  padding:'15px 30px',
  border:'none',
  borderRadius:'18px',
  background:'linear-gradient(to right,#06b6d4,#8b5cf6)',
  color:'white',
  fontWeight:'bold',
  fontSize:'18px'
}


// Advanced Futuristic Dashboard Upgrades Added
