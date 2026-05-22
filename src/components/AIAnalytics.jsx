
export default function AIAnalytics(){
  const cards = [
    ['Weak Subject','Chemical Bonding'],
    ['Learning Style','Visual Learner'],
    ['Retention','82%'],
    ['AI Mode','Adaptive'],
    ['Focus','3D Simulations'],
    ['Daily Goal','2 Missions']
  ]

  return(
    <div style={{marginTop:'50px',background:'#081120',padding:'35px',borderRadius:'30px'}}>
      <h2 style={{fontSize:'52px',marginBottom:'25px'}}>🧠 AI Learning DNA</h2>

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',
        gap:'20px'
      }}>
        {cards.map((card,index)=>(
          <div key={index} style={{
            background:'#0f172a',
            padding:'25px',
            borderRadius:'22px'
          }}>
            <h3 style={{color:'#06b6d4'}}>{card[0]}</h3>
            <p style={{marginTop:'12px',fontSize:'28px'}}>{card[1]}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
