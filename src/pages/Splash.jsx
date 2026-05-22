
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Splash(){

  return(
    <div style={{
      minHeight:'100vh',
      display:'flex',
      flexDirection:'column',
      justifyContent:'center',
      alignItems:'center',
      textAlign:'center',
      background:'radial-gradient(circle,#0f172a,#020617)',
      padding:'20px'
    }}>

      <motion.h1
        initial={{opacity:0,scale:0.5}}
        animate={{opacity:1,scale:1}}
        transition={{duration:1}}
        style={{
          fontSize:'80px',
          fontWeight:'900',
          background:'linear-gradient(to right,#06b6d4,#8b5cf6)',
          WebkitBackgroundClip:'text',
          color:'transparent'
        }}
      >
        NEUROVERSE AI
      </motion.h1>

      <p style={{
        marginTop:'20px',
        fontSize:'24px',
        color:'#cbd5e1',
        maxWidth:'900px'
      }}>
        Futuristic AI Powered Educational Metaverse
      </p>

      <Link to="/dashboard">
        <button style={{
          marginTop:'40px',
          padding:'18px 40px',
          border:'none',
          borderRadius:'20px',
          background:'linear-gradient(to right,#06b6d4,#8b5cf6)',
          color:'white',
          fontSize:'22px',
          fontWeight:'bold'
        }}>
          ENTER UNIVERSE
        </button>
      </Link>

    </div>
  )
}
