import React from "react";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1 className="title">🛒 Our Products</h1>
      <div className="grid">
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            title={product.title}
            price={product.price}
            image={product.image}
            description={product.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;