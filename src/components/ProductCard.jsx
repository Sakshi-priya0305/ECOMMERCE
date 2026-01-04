function ProductCard({ product, addToCart }) {
  const outOfStock = product.stock === 0;

  return (
    <div className="card">
      <h4>{product.title}</h4>
      <p>₹{product.price}</p>
      <p>{product.category}</p>
      <p>{outOfStock ? "Out of stock" : "In stock"}</p>

      <button
        disabled={outOfStock}
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
