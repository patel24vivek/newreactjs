import React from 'react'
import Header from './Component/Comon/Header/Header'
import Footer from './Component/Comon/Footer/Footer'
import Home from './Component/Home/Home'
import ScrollToTop from "react-scroll-to-top";
import { BiUpArrowAlt } from 'react-icons/bi';


const App = () => {
  return (
    <>
      <ScrollToTop 
        smooth 
        component={<BiUpArrowAlt size={30}/>}
        
        style={{ backgroundColor : "white",
          height :"40px",

          width:"40px",
          display :"flex",
          alignItems :"center",
          padding :"10px",
          marginBottom :"160px",
          marginRight : "110px",
          borderRadius :"100%",
          
          
         }}
         
      />
      <Header/>
      <Home/>
      <Footer/>
    </>
  )
}

export default App
