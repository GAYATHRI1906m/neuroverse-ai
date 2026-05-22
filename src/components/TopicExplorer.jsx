
export default function TopicExplorer({subject,topics}){

  return(
    <div style={{
      marginTop:'50px',
      background:'#081120',
      padding:'30px',
      borderRadius:'30px',
      border:'1px solid rgba(6,182,212,0.2)'
    }}>

      <h2 style={{
        fontSize:'50px',
        marginBottom:'25px'
      }}>
        {subject}
      </h2>

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',
        gap:'20px'
      }}>

        {topics.map((topic,index)=>(
          <div
            key={index}
            style={{
              background:'#0f172a',
              padding:'25px',
              borderRadius:'22px',
              border:'1px solid rgba(6,182,212,0.25)'
            }}
          >
            <h3 style={{
              fontSize:'28px'
            }}>
              📘 {topic}
            </h3>

            <p style={{
              marginTop:'12px',
              color:'#cbd5e1',
              lineHeight:'1.6'
            }}>
              Includes:
              3D diagrams,
              AI explanations,
              interactive quizzes,
              animations,
              simulations and practice missions.
            </p>

          </div>
        ))}

      </div>

    </div>
  )
}
