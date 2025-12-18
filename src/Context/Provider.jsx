import React, { useState } from 'react'
import MyContext from './MyContext'
import { useNavigate } from 'react-router-dom'

const Provider = ({children}) => {
  const Navigate=useNavigate()

    const handleNav =(item) =>{
Navigate(item)

localStorage.setItem('location',item)
    }
  return (
  <MyContext.Provider value={{handleNav}}>
{children}
  </MyContext.Provider>
  )
}

export default Provider
