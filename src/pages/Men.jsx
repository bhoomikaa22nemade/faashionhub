import React from "react";
import products from "../productsData";
import ProductCard from "../components/ProductCart";
import "../pages/Men.css";

function Men({ addToCart }) {
  const menProducts = products.filter((p) => p.category === "Men");

  return (
    <div className="product-container">
      <h2>Men’s Collection</h2>
      <div className="product-grid">
        {menProducts.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default Men;

