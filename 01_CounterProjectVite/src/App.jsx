
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  const [set, setValue] = useState(15)
 
    function increse(){
      setValue(set + 1)
    }

    function dencrese(){
       setValue( set -1)
     if (set > 0 ) setValue( counter -1);
    }


  
  return (
    <>
    <h1>Counter</h1>
    <h2>Count:{set}</h2>ls
    <button onClick={increse}>ADD+</button>
    <br/>
    <button onClick={dencrese}>Delete-</button>
    </>
  )
}

export default App
