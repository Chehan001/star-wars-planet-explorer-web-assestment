import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PlanetDetails from './pages/PlanetDetails.jsx'
import PlanetList from './pages/PlanetList.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PlanetList />} />
        <Route path="/planets/:id" element={<PlanetDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
