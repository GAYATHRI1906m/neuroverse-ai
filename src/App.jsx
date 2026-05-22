
import { Routes, Route } from 'react-router-dom'

import Splash from './pages/Splash'
import Dashboard from './pages/Dashboard'
import AIQuiz from './pages/AIQuiz'
import Profile from './pages/Profile'
import ExamMode from './pages/ExamMode'
import ChemistryWorld from './worlds/ChemistryWorld'
import SubjectsUniverse from './pages/SubjectsUniverse'
import InteractiveLearning from './pages/InteractiveLearning'

export default function App(){

  return(
    <Routes>
      <Route path="/" element={<InteractiveLearning />} />
      <Route path="/splash" element={<Splash />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/ai-quiz" element={<AIQuiz />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/exam-mode" element={<ExamMode />} />
      <Route path="/chemistry" element={<ChemistryWorld />} />
      <Route path="/subjects" element={<SubjectsUniverse />} />
      <Route path="/interactive-learning" element={<InteractiveLearning />} />
    </Routes>
  )
}
