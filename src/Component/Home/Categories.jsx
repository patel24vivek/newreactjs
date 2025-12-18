import React from 'react'
import CategoriesData from './CategoriesData'
import "./Categories.scss"
import { FaArrowRightLong } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

const Categories = () => {
  return (
    <div className='container'>
      {CategoriesData.map((item) => (
        <div className="card" key={item.id}>
          <div className='head'>
            <h1>{item.title}</h1>          
            <Link to={`/category/${item.id}`} className='li'>
              <button>Shop now <FaArrowRightLong/></button>
            </Link>
          </div>
          <div className="image">
            <img src={item.image} alt={item.title} />
          </div>
          
        </div>
      ))}
    </div>
  )
}

export default Categories
