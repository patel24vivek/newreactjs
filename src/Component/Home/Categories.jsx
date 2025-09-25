import React from 'react'
import CategoriesData from './CategoriesData'
import "./categories.scss"
import { FaArrowRightLong } from 'react-icons/fa6'
const Categories = () => {
  return ( <>
    <div className='container'>
            {CategoriesData.map((item) => (
                <div className="card" key={item.title}>
                    <div className='head'>
                        <h1>{item.title}</h1>
                        <button>Shop now <FaArrowRightLong/></button>
                    </div>
                    <img src={item.image} alt="" />
              </div>
          ))}
    </div>           
    </>
  )
}

export default Categories