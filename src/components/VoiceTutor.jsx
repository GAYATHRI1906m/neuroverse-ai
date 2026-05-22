
import { useState } from 'react'

export default function VoiceTutor(){

  const [speech,setSpeech] = useState('')

  const startVoice = ()=>{

    const recognition = new window.webkitSpeechRecognition()

    recognition.lang = 'en-US'

    recognition.start()

    recognition.onresult = (event)=>{
      setSpeech(event.results[0][0].transcript)
    }
  }

  return(
    <div style={{
      background:'#0f172a',
      padding:'30px',
      borderRadius:'25px',
      marginTop:'30px'
    }}>

      <h2 style={{fontSize:'40px'}}>🎤 AI Voice Tutor</h2>

      <button
        onClick={startVoice}
        style={{
          marginTop:'20px',
          padding:'15px 30px',
          border:'none',
          borderRadius:'18px',
          background:'linear-gradient(to right,#06b6d4,#8b5cf6)',
          color:'white',
          fontWeight:'bold'
        }}
      >
        Start Talking
      </button>

      <div style={{
        marginTop:'20px',
        background:'#1e293b',
        padding:'20px',
        borderRadius:'20px'
      }}>
        {speech || 'Your voice input appears here...'}
      </div>

    </div>
  )
}
