import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Cards from './componnts/Cards'
import './App.css'

function App() {
 

  return (
    <>
    <h1 className='bg-green-400 p-4 rounded-xl'>Tailwind Is Running</h1>

    
    <Cards userName = 'Sheetal Sharma'  Paragraph = 'i love you queen'/>
    <Cards userName = 'Sheetal Queen'/>
    </>

  )
}

export default App
