import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Component/Home/Home'
import Header from './Component/Comon/Header/Header'
import App from './App'


createRoot(document.getElementById('root')).render(
  <StrictMode>
 <App/>
  </StrictMode>,
)
