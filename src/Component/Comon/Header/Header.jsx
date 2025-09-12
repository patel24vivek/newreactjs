import React from 'react'
import './Header.scss'
import { CgShoppingCart } from 'react-icons/cg'
import { BiRightArrow, BiRightArrowAlt } from 'react-icons/bi'

const Header = () => {
  return (
    <div className='main-header'>
      <div className="left">
        <span>Oasis</span>
      </div>
      <div className="mid">
          <a href="">Home</a>
          <a href="">Shope</a>
          <a href="">categories</a>
          <a href="">Blog</a>
      </div>
      <div className="right">
        <div className="cart"><CgShoppingCart/>
        <span>3</span>
        </div>
        <button>
          Getstarted <BiRightArrowAlt/>
        </button>
      </div>
    </div>
  )
}

export default Header
