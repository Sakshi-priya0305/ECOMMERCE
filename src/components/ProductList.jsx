import ProductCard from "./ProductCard";
import { memo } from "react";

function ProductList({ products, addToCart }) {
  if (!products.length) {
    return <p>No products found 😢</p>;
  }

  return (
    <div className="grid">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default memo(ProductList);

