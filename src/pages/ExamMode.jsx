
export default function ExamMode(){

  return(
    <div style={{
      minHeight:'100vh',
      background:'black',
      color:'white',
      padding:'40px'
    }}>

      <h1 style={{fontSize:'70px'}}>
        📚 Exam Mode
      </h1>

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',
        gap:'30px',
        marginTop:'40px'
      }}>

        <div style={card}>
          <h2>Chemistry Mock Test</h2>
          <button style={btn}>Start Exam</button>
        </div>

        <div style={card}>
          <h2>Physics Revision</h2>
          <button style={btn}>Start Revision</button>
        </div>

      </div>

    </div>
  )
}

const card = {
  background:'#0f172a',
  padding:'30px',
  borderRadius:'25px'
}

const btn = {
  marginTop:'20px',
  padding:'15px 30px',
  border:'none',
  borderRadius:'18px',
  background:'#06b6d4',
  color:'white',
  fontWeight:'bold'
}
