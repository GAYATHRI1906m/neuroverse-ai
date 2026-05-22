
import { useState } from 'react'

const questions = [
  {
    question:'What is H2O?',
    options:['Water','Salt','Oxygen','Hydrogen'],
    answer:'Water'
  },
  {
    question:'Which bond shares electrons?',
    options:['Ionic','Covalent','Metallic','Hydrogen'],
    answer:'Covalent'
  }
]

export default function ChemistryQuiz(){

  const [current,setCurrent] = useState(0)
  const [score,setScore] = useState(0)
  const [finished,setFinished] = useState(false)

  const handleAnswer = (option)=>{

    if(option === questions[current].answer){
      setScore(score + 1)
    }

    if(current < questions.length - 1){
      setCurrent(current + 1)
    }else{
      setFinished(true)
    }
  }

  return(
    <div style={{padding:'40px'}}>

      <div style={{
        background:'#0f172a',
        padding:'40px',
        borderRadius:'30px'
      }}>

        {!finished ? (
          <>
            <h2 style={{fontSize:'38px'}}>
              {questions[current].question}
            </h2>

            <div style={{
              display:'grid',
              gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',
              gap:'20px',
              marginTop:'30px'
            }}>

              {questions[current].options.map((option,index)=>(
                <button
                  key={index}
                  onClick={()=>handleAnswer(option)}
                  style={{
                    padding:'20px',
                    border:'none',
                    borderRadius:'20px',
                    background:'#1e293b',
                    color:'white',
                    fontSize:'18px'
                  }}
                >
                  {option}
                </button>
              ))}

            </div>
          </>
        ) : (
          <div style={{textAlign:'center'}}>

            <h1 style={{
              fontSize:'80px',
              color:'#06b6d4'
            }}>
              {score}/{questions.length}
            </h1>

            <p style={{fontSize:'28px'}}>
              🔥 XP Earned +250
            </p>

          </div>
        )}

      </div>

    </div>
  )
}
