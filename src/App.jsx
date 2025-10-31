import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import './App.css'

// Componentes
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/pages/Home'
import Questionario from './components/pages/Questionario'
import Dashboard from './components/pages/Dashboard'
import RelatorViolacao from './components/pages/RelatorViolacao'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/questionario" element={<Questionario />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/relatar-violacao" element={<RelatorViolacao />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

