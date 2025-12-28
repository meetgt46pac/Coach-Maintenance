import React from 'react'
import StartSection from './components/StartSection'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './components/HomePage'
import BrakePage from './components/BrakePage'
import BogiePage from './components/BogiePage'
import Safety from './components/Safety'
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<StartSection />} />
        <Route path='/home' element={<Home />} />
        <Route path='/brake-system' element={<BrakePage />} />
        <Route path='/bogie-frame' element={<BogiePage />} />
        <Route path='/general-safety' element={<Safety />} />
      </Routes>
    </Router>
  )
}

export default App