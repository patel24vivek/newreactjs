import React from 'react'
import Picture from '../../assets/picture.svg';
import BlogData from "./Blogdata.jsx"
import '../blog/blog.scss'
import { CgArrowLongRight } from 'react-icons/cg';

const Blog = () => {
  return (
    <>
    
        <div className="in">
            <h1>Transforming Your Living Space: Top Trends in Modern Furniture</h1>
            <span>Explore the latest trends in modern furniture design that can elevate your living space with style and functionality</span> <br /><br /><br />
                <button className='read'>Read artical<CgArrowLongRight/></button>
                
                <img src={Picture} alt="" />
            
            <div className="sectionto">
                <h2>Latest Articles</h2>
               <div className="cardcontainer">
            {BlogData.map((item) => (
                <div className="card" key={item.title}>
                    <img src={item.image} />
                    <span className='t'>{item.title}</span>
                    <p>{item.description}</p>
                    <button className='bt'>Interior Design</button>
                </div>
            ))}
               </div>


            </div>

        </div>
    
    </>
  )
}

export default Blog