import React from 'react';
import { useSelector } from 'react-redux';

const ProductList = () => {
  const products = useSelector((state) => state.products.filteredProducts);

  if (products.length === 0) {
    return <div className="no-products">No products found matching your filters.</div>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <img src={product.image} alt={product.name} className="product-image" />
          <div className="product-details">
            <h3 className="product-name">{product.name}</h3>
            <span className="product-category">{product.category}</span>
            <div className="product-price">${product.price.toFixed(2)}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
