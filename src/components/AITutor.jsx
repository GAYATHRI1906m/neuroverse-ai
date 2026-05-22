
import { useState } from 'react'

export default function AITutor(){

  const [question,setQuestion] = useState('')
  const [answer,setAnswer] = useState('')

  const askAI = ()=>{

    setAnswer(`
🤖 Neuroverse AI Tutor

Question:
${question}

Explanation:
This topic is explained step-by-step using simple concepts,
3D visual diagrams, simulations and real-world examples.

AI Recommendations:
• Explore the 3D model
• Watch the animated simulation
• Attempt adaptive quiz
• Practice weak concepts

Learning Style Detected:
✔ Visual Learning
✔ Interactive Simulation Recommended
`)
  }

  return(
    <div style={{
      marginTop:'70px',
      background:'#0f172a',
      padding:'35px',
      borderRadius:'30px'
    }}>

      <h2 style={{
        fontSize:'50px'
      }}>
        🤖 Advanced AI Tutor
      </h2>

      <input
        value={question}
        onChange={(e)=>setQuestion(e.target.value)}
        placeholder="Ask any topic, formula or concept..."
        style={{
          width:'100%',
          marginTop:'25px',
          padding:'22px',
          borderRadius:'20px',
          border:'none',
          background:'#1e293b',
          color:'white',
          fontSize:'18px'
        }}
      />

      <button
        onClick={askAI}
        style={{
          marginTop:'20px',
          padding:'16px 35px',
          border:'none',
          borderRadius:'18px',
          background:'linear-gradient(to right,#06b6d4,#8b5cf6)',
          color:'white',
          fontWeight:'bold',
          fontSize:'18px'
        }}
      >
        Ask AI Tutor
      </button>

      {answer && (
        <div style={{
          marginTop:'25px',
          background:'#1e293b',
          padding:'30px',
          borderRadius:'25px',
          whiteSpace:'pre-wrap',
          lineHeight:'1.8'
        }}>
          {answer}
        </div>
      )}

    </div>
  )
}
