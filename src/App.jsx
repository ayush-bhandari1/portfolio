import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import './index.css'

function App() {
  return (
    <div className="app-container">
      <Navbar />

      <main>
        {/* Wrap Hero in a div with id="about" for navigation */}
        <div id="about">
          <Hero />
        </div>
        {/* <Projects /> */}
        <Skills />
        <Achievements />
      </main>
    </div>
  )
}

export default App
