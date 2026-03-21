import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Sheetal from './sheetal.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Sheetal/>
  </StrictMode>,
)
