
import { useState } from 'react'

export default function AIAssistant(){

  const [question,setQuestion] = useState('')
  const [answer,setAnswer] = useState('')

  const askAI = ()=>{

    setAnswer(
      `AI Assistant Response:

      ${question}

      This topic is explained with simplified futuristic learning guidance.
      Practice simulations and quizzes for better understanding.`
    )
  }

  return(
    <div style={{
      background:'#0f172a',
      padding:'35px',
      borderRadius:'30px',
      marginTop:'40px'
    }}>

      <h2 style={{fontSize:'45px'}}>
        🤖 Neuroverse AI Assistant
      </h2>

      <input
        value={question}
        onChange={(e)=>setQuestion(e.target.value)}
        placeholder="Ask any doubt..."
        style={{
          width:'100%',
          marginTop:'25px',
          padding:'20px',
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
          padding:'18px 35px',
          border:'none',
          borderRadius:'18px',
          background:'linear-gradient(to right,#06b6d4,#8b5cf6)',
          color:'white',
          fontWeight:'bold',
          fontSize:'18px'
        }}
      >
        Ask AI
      </button>

      {answer && (
        <div style={{
          marginTop:'25px',
          background:'#1e293b',
          padding:'25px',
          borderRadius:'20px',
          whiteSpace:'pre-wrap'
        }}>
          {answer}
        </div>
      )}

    </div>
  )
}
