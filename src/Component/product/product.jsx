import React from 'react'
import { useParams, Link } from 'react-router-dom'
 import './product.scss'
import CategoriesData from '../Home/CategoriesData'

const Product = () => {
  const { id } = useParams()

  // find category by id
  const category = CategoriesData.find(cat => String(cat.id) === String(id))

  if (!category) {
    return (
      <div className='not-found'>
        <h2>Category not found</h2>
        <Link to='/categories'>Back to categories</Link>
      </div>
    )
  }

  return (
    <div className='product-container'>
      <h1>{category.title} Products</h1>
      <div className='product-grid'>
        {category.products.map((item) => (
          <div className='product-card' key={item.productId}>
            <h1>{item.length}</h1>
            <img src={item.image} alt={item.name} />
            <div className='head'>
              <h3>{item.name}</h3>
              <p className='price'>₹{item.price}</p>
            </div>
          </div>
        ))}
      </div>
      <Link to='/categories' className='back-link'>← Back to categories</Link>
    </div>
  )
}

export default Product