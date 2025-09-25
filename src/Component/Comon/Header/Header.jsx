import React, { useState } from 'react'
import './Header.scss'
import { CgShoppingCart } from 'react-icons/cg'
import { BiRightArrowAlt } from 'react-icons/bi'
import Login from './Login/Login'
import Register from './Login/Register'

const Header = () => {
  const [openLogin, setOpenLogin] = useState(false);
  const [openRegister, setOpenRegister] = useState(false);
  const [registerView, setRegisterView] = useState("register"); 

  const handleOpenLogin = () => {
    setOpenLogin(true);
    document.querySelector('body').style.overflow = 'hidden';
  };

  const handleOpenRegister = (view = "register") => {
    setRegisterView(view);
    setOpenRegister(true);
    document.querySelector('body').style.overflow = 'hidden';
  };

  const handleClose = () => {
    setOpenLogin(false);
    setOpenRegister(false);
    document.querySelector('body').style.overflow = 'auto';
  };

  return (
    <>
      <div className='main-header'>
        <div className="left">
          <span>Oasis</span>
        </div>
        <div className="mid">
          <a href="">Home</a>
          <a href="">Shop</a>
          <a href="">Categories</a>
          <a href="">Blog</a>
        </div>
        <div className="right">
          <div className="cart">
            <CgShoppingCart />
            <span>3</span>
          </div>
          <button onClick={handleOpenLogin}>
            Get started <BiRightArrowAlt />
          </button>
        </div>
      </div>

      {/* Login Drawer */}
      {openLogin && (
        <Login 
          close={handleClose} 
          openRegister={(view) => {
            setOpenLogin(false);   // close login drawer
            handleOpenRegister(view); // open register drawer
          }}
        />
      )}

      {/* Register Drawer */}
      {openRegister && (
        <Register 
          close={handleClose} 
          initialView={registerView} 
           openLogin={handleOpenLogin}  
        />
      )}
    </>
  )
}

export default Header
