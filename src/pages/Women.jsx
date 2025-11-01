import React, { useState, useEffect } from "react";
import products from "../productsData";
import ProductCard from "../components/ProductCart";
import "../pages/Women.css";

function Women({ addToCart }) {
  const [category, setCategory] = useState("Casual"); 
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {

    const womenProducts = products.filter((p) => p.category === "Women");


    const categoryFiltered = womenProducts.filter((p) => p.type === category);

    setFilteredProducts(categoryFiltered);
  }, [category]);

  return (
    <div className="product-container">
      <h2>Women’s Collection</h2>


      <div className="filter-buttons">
        {["Casual", "Traditional", "Kurtis"].map((cat) => (
          <button
            key={cat}
            className={category === cat ? "active" : ""}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>


      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))
        ) : (
          <p className="no-products">No products available in this category.</p>
        )}
      </div>
    </div>
  );
}

export default Women;
