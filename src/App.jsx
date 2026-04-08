import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Compatibility from './pages/Compatibility'
import Tarot from './pages/Tarot'
import MBTI from './pages/MBTI'

const App = () => {
  return (
    <div className="min-h-screen w-full" style={{ background: '#0d0d1a' }}>
      <Navbar />
      <div className="w-full">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/compatibility" element={<Compatibility />} />
        <Route path="/tarot" element={<Tarot />} />
        <Route path="/mbti" element={<MBTI />} />
      </Routes>
      </div>
    </div>
  )
}

export default App
