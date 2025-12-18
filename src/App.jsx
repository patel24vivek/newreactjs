import React, { useEffect } from "react";
import Header from "./Component/Comon/Header/Header";
import Footer from "./Component/Comon/Footer/Footer";
import Home from "./Component/Home/Home";
import ScrollToTop from "react-scroll-to-top";
import { BiUpArrowAlt } from "react-icons/bi";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Blog from "./Component/blog/Blog";
import Categories from "./Component/Home/Categories";
import Product from "./Component/product/product";
import Provider from "./Context/Provider";
import Banner from "./Component/Home/Banner";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Provider>
           <ScrollToTop 
        smooth 
        component={<BiUpArrowAlt size={30}/>}
        
        style={{ backgroundColor : "white",
          height :"40px",

          width:"40px",
          display :"flex",
          alignItems :"center",
          padding :"10px",
          marginBottom :"50px",
          marginRight : "30px",
          borderRadius :"100%",
          
          
         }}   
      /> 
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/banner" element={<Banner />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/category/:id" element={<Product />} />
          </Routes>
          <Footer/>
        </Provider>
      </BrowserRouter>
    </>
  );
};

export default App;
