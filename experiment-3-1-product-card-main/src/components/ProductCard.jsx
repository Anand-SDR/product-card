import React from 'react';
import './ProductCard.css';

const ProductCard = ({ title, price, image, description }) => {
  return (
    <div className="card">
      <div className="image-wrap">
        <img src={image} alt={title} />
      </div>
      <h3>{title}</h3>
      <p className="desc">{description}</p>
      <div className="price">${(price / 100).toFixed(2)}</div>
      <button className="buy-btn">Add to Cart</button>
    </div>
  );
};

export default ProductCard;