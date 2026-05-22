import { subjectDetails } from '../data/subjectDetails'
import Topic3DCard from '../components/Topic3DCard'

export default function SubjectsUniverse(){

  return(
    <div style={{
      minHeight:'100vh',
      background:'#f8fafc',
      color:'#0f172a',
      padding:'30px'
    }}>

      <div style={{
        textAlign:'center',
        marginBottom:'30px'
      }}>
        <h1 style={{
          fontSize:'55px',
          fontWeight:'800',
          color:'#2563eb'
        }}>
          📚 Learn Science Easily
        </h1>

        <p style={{
          marginTop:'15px',
          fontSize:'20px',
          color:'#475569',
          maxWidth:'850px',
          marginInline:'auto',
          lineHeight:'1.7'
        }}>
          Simple learning with AI explanations,
          3D diagrams and fun quizzes for students.
        </p>
      </div>

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))',
        gap:'20px',
        marginBottom:'35px'
      }}>
        <div style={stepCard}>
          <h3>1️⃣ Choose Subject</h3>
          <p>Select a subject and begin learning.</p>
        </div>

        <div style={stepCard}>
          <h3>2️⃣ Learn with 3D</h3>
          <p>Understand concepts using diagrams and animations.</p>
        </div>

        <div style={stepCard}>
          <h3>3️⃣ Practice Quiz</h3>
          <p>Test your knowledge with fun quizzes.</p>
        </div>
      </div>

      {Object.entries(subjectDetails).map(([subject,topics],index)=>(
        <div
          key={index}
          style={{
            marginTop:'35px',
            background:'white',
            padding:'30px',
            borderRadius:'25px',
            boxShadow:'0 4px 15px rgba(0,0,0,0.08)'
          }}
        >

          <h2 style={{
            fontSize:'40px',
            marginBottom:'25px',
            color:'#1d4ed8'
          }}>
            📘 {subject}
          </h2>

          <div style={{
            display:'grid',
            gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',
            gap:'20px'
          }}>

            {Object.entries(topics).map(([topic,description],i)=>(
              <Topic3DCard
                key={i}
                topic={topic}
                description={description}
              />
            ))}

          </div>

        </div>
      ))}

    </div>
  )
}

const stepCard = {
  background:'white',
  padding:'25px',
  borderRadius:'20px',
  boxShadow:'0 4px 15px rgba(0,0,0,0.08)',
  textAlign:'center'
}
