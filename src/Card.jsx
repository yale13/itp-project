import React from 'react'

function card({title,des,image,price}) {
  return (
    <div>
        <div className="card">
          <img src={image} alt="" />
          <div className="title">
            <h2>{title}</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam, atque?</p>
            <p>{price}$</p>
          </div>
        </div>
    </div>
  )
}

export default card