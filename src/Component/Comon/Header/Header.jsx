import React, { useContext, useState } from 'react'
import './Header.scss'
import { CgShoppingCart } from 'react-icons/cg'
import { BiRightArrowAlt } from 'react-icons/bi'
import { HiMenu, HiX } from 'react-icons/hi'
import Login from './Login/Login'
import Register from './Login/Register'
import { Link } from 'react-router-dom'
import MyContext from '../../../Context/MyContext'

const Header = () => {
  const [openLogin, setOpenLogin] = useState(false)
  const [openRegister, setOpenRegister] = useState(false)
  const [registerView, setRegisterView] = useState("register")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const { handleNav } = useContext(MyContext)

  const handleOpenLogin = () => {
    setOpenLogin(true)
    document.querySelector('body').style.overflow = 'hidden'
  }

  const handleOpenRegister = (view = "register") => {
    setRegisterView(view)
    setOpenRegister(true)
    document.querySelector('body').style.overflow = 'hidden'
  }

  const handleClose = () => {
    setOpenLogin(false)
    setOpenRegister(false)
    document.querySelector('body').style.overflow = 'auto'
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const handleNavClick = (path) => {
    handleNav(path)
    setMobileMenuOpen(false)
  }

  return (
    <>
      <div className='main-header'>
        <div className="left">
          <Link to="/" style={{ textDecoration: 'none' }}>
            <span>Oasis</span>
          </Link>
        </div>
        <div className="mid">
          <h3 onClick={() => handleNavClick('/')}>Home</h3>
          <h3 onClick={() => handleNavClick('/categories')}>Categories</h3>
          <h3 onClick={() => handleNavClick('/blog')}>Blog</h3>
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

        {/* Mobile Menu Toggle */}
        <div className="mobile-toggle" onClick={toggleMobileMenu}>
          {mobileMenuOpen ? <HiX /> : <HiMenu />}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={toggleMobileMenu} />
      )}

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <h3 onClick={() => handleNavClick('/')}>Home</h3>
          <h3 onClick={() => handleNavClick('/categories')}>Categories</h3>
          <h3 onClick={() => handleNavClick('/blog')}>Blog</h3>
          <button onClick={() => {
            handleOpenLogin()
            setMobileMenuOpen(false)
          }}>
            Get started <BiRightArrowAlt />
          </button>
        </div>
      

      {/* Login Drawer */}
      {openLogin && (
        <Login 
          close={handleClose} 
          openRegister={(view) => {
            setOpenLogin(false)
            handleOpenRegister(view)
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