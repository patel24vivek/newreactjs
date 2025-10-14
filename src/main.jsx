import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Component/Home/Home'
import Header from './Component/Comon/Header/Header'
import App from './App'
import ProductList from './Component/api'


createRoot(document.getElementById('root')).render(
  <StrictMode>
 <App/>
 <ProductList/>
  </StrictMode>,
)
