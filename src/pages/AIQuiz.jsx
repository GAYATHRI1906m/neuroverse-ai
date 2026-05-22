
import { useState } from 'react'

export default function AIQuiz(){

  const [topic,setTopic] = useState('')
  const [quiz,setQuiz] = useState('')

  const generateQuiz = ()=>{

    setQuiz(`
1. Explain ${topic}

2. Important formulas of ${topic}

3. MCQ related to ${topic}
`)
  }

  return(
    <div style={{
      minHeight:'100vh',
      background:'black',
      color:'white',
      padding:'40px'
    }}>

      <h1 style={{fontSize:'60px'}}>
        🧠 AI Quiz Generator
      </h1>

      <input
        value={topic}
        onChange={(e)=>setTopic(e.target.value)}
        placeholder="Enter Topic"
        style={{
          width:'100%',
          marginTop:'30px',
          padding:'20px',
          border:'none',
          borderRadius:'20px',
          background:'#1e293b',
          color:'white',
          fontSize:'18px'
        }}
      />

      <button
        onClick={generateQuiz}
        style={{
          marginTop:'20px',
          padding:'18px 40px',
          border:'none',
          borderRadius:'20px',
          background:'linear-gradient(to right,#06b6d4,#8b5cf6)',
          color:'white',
          fontWeight:'bold',
          fontSize:'18px'
        }}
      >
        Generate Quiz
      </button>

      {quiz && (
        <div style={{
          marginTop:'30px',
          background:'#0f172a',
          padding:'30px',
          borderRadius:'25px',
          whiteSpace:'pre-wrap'
        }}>
          {quiz}
        </div>
      )}

    </div>
  )
}
