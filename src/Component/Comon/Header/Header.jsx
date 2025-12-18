import React, { useContext, useState } from 'react'
import './Header.scss'
import { CgShoppingCart } from 'react-icons/cg'
import { BiRightArrowAlt } from 'react-icons/bi'
import Login from './Login/Login'
import Register from './Login/Register'
import { Link } from 'react-router-dom'
import MyContext from '../../../Context/MyContext'


const Header = () => {
  
  const [openLogin, setOpenLogin] = useState(false);
  const [openRegister, setOpenRegister] = useState(false);
  const [registerView, setRegisterView] = useState("register");
  
  const{handleNav} =useContext(MyContext)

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
       <Link to="/" style={{ textDecoration: 'none' }}><span>Oasis</span></Link> 
      </div>
      <div className="mid">
        <h3 onClick={()=>handleNav('/')}>Home</h3>
        {/* <h3 onClick={()=>handleNav('/shop')}>Shop</h3> */}
        <h3 onClick={()=>handleNav('/categories')}>Categories</h3>
        <h3 onClick={()=>handleNav('/blog')}>Blog</h3>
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
