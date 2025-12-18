import React, { useEffect } from 'react'
import "./Home.scss"
import Banner from './Banner'
import Categories from './Categories'
import {  useNavigate } from 'react-router-dom'

const Home = () => {
  const Navogate = useNavigate()

 

  useEffect(()=>{
    const storeloc=localStorage.getItem('location')
    if(storeloc){

Navogate(storeloc)
    }else{
     Navogate('/') 
    }
  })
  return ( <>
   <Banner/>
   <Categories/>
   </>
  )
}

export default Home
