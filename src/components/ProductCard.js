import React from 'react'

function ProductCard(props) {
  var item = props.item

  return (
    <div className="card">
      <div className="card__img-box">
        <img className="card__img" src={item.thumbnail} alt={item.title} />
      </div>
      <div className="card__body">
        <h3 className="card__title">{item.title}</h3>
        <p className="card__price">${item.price}</p>
      </div>
    </div>
  )
}

export default ProductCard
