import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/header'

import React from "react";


function App() {
  return (
    <div className="app">
      <Header />
    <main className="app-container">
      <h1 className="title">About wachira-Enterprises</h1>

      <p className="paragraph">
        wachira-Enterprises is a innovative company focused on driving entrepreneurial excellence and fostering a culture of innovation. 
        We are committed to providing cutting-edge solutions that empower businesses and individuals to achieve their goals.
      </p>

      <p className="paragraph">
        Joel wachira is an amitious entrepreneur and the visionary behind wachira-Enterprises. With a passion for technology and a keen eye for market trends, Joel has successfully launched several ventures that have made a significant impact in their respective industries.
      </p>

      <p className="paragraph">
        Beyond business, Joel wachira is known for his bold vision of the future. He has 
        expressed goals such as sustainable development, reducing poverty, 
        and integrating artificial intelligence responsibly into society.
      </p>
    </main>
    </div>
  )
}

export default App