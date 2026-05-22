
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float } from '@react-three/drei'
import ChemistryQuiz from '../quizzes/ChemistryQuiz'

function Atom(){

  return(
    <Float speed={3}>
      <mesh>
        <sphereGeometry args={[1.5,64,64]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={2}
        />
      </mesh>
    </Float>
  )
}

export default function ChemistryWorld(){

  return(
    <div style={{
      minHeight:'100vh',
      background:'black',
      color:'white'
    }}>

      <div style={{height:'70vh'}}>

        <Canvas camera={{position:[0,0,6]}}>
          <ambientLight intensity={2} />
          <pointLight position={[10,10,10]} />

          <Atom />

          <OrbitControls />
        </Canvas>

      </div>

      <div style={{padding:'40px'}}>

        <h1 style={{fontSize:'60px'}}>
          🧪 Chemistry Planet
        </h1>

        <p style={{
          marginTop:'10px',
          fontSize:'20px',
          color:'#cbd5e1'
        }}>
          Interactive molecules, AI learning and futuristic chemistry simulations.
        </p>

      </div>

      <ChemistryQuiz />

    </div>
  )
}
