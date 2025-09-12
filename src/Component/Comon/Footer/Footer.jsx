import React from 'react'
import './Footer.scss'

const Footer = () => {
  return (
    <div className='footer-main'>
      <div className="one">
          <h1>
            Oasis
          </h1>

          <span>
            <a href=""> Home </a> /
            <a href="">Blog</a> /    
            <a href="">Sale</a> /
            <a href="">About us</a> / 
          </span>
      </div>
      <div className="two">
        <div className='subone'>
        <p>Contact us</p> 
          <span>+91 7573899783</span>
        </div>
        <div className='subtwo'>
          <p>Email</p>
          <span>vivekpatel@gmail.com</span>
          
        </div>
      </div>
      <div className="three">
        <div className='subthree'>
          <p>ADDRESS</p> 
          <span>Lorem ipsum dolor sit amet, consectetur</span>
        </div>
        <div className='subfour'>
          <p>OPENING HOURS</p>
          <span>9AM--6AM</span>
        </div>
      </div>
      <div className="four">
        <span>
          © 2023
          <span style={{ display: 'inline-block', width: '15px', borderBottom: '1.5px solid #626262ff', margin: '5px 5px' }}></span>
          Copyright 
        </span>
      </div>
    </div>
  )
}

export default Footer
