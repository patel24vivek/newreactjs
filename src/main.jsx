import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
// import ProductList from './Component/api'
// import Vivekk from '../newreactjs/.idea/prac/Vivekk'


createRoot(document.getElementById('root')).render(
  <StrictMode>
 <App/>
{/* <Vivekk/> */}
{/* <ProductList/>  */}

  </StrictMode>,
)
