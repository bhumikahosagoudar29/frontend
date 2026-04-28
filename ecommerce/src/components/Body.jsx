import React from 'react'
import "./Body.css"
const Body = ({img,name,price}) => {
  return (

     
      <div className='cards'>
       <img src={img} alt="" className='Abc' />
       <h4>{name}</h4>
        <p>{price}</p>
       <button className='buttonstyle'>Add to cart </button>

      </div>
    
  )
}

export default Body
