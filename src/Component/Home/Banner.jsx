import React from 'react'
import "./Banner.scss"

const Banner = () => {
  return (<>
    <div className='banner1'>
        <span >FURNITURE STORE</span>
        <h1>Discover the Artistry of Modern Contemporary Furniture</h1>
        <p>Experience the elegance and functionality of cutting-edge design where luxury meets innovation in every piece for ultimate relaxation</p>
       <div className='image'><img src='./bannerimg.svg' alt="" /></div>
    </div>
    <div className="he"><span >CATEGORIES</span></div>
    </>
  )
}

export default Banner