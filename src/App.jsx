import { useEffect, useMemo, useState } from "react";
import Filters from "./components/Filters";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import useCart from "./hooks/useCart";

function App() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    sort: "",
  });

  const { cart, addToCart, removeFromCart, updateQty } = useCart();

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=20")
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (filters.search) {
      list = list.filter(p =>
        p.title.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.category !== "all") {
      list = list.filter(p => p.category === filters.category);
    }

    if (filters.sort === "low-high") {
      list.sort((a, b) => a.price - b.price);
    }

    if (filters.sort === "high-low") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, filters]);

  return (
    <div className="container">
      <h1>E-Commerce Product & Cart</h1>

      <Filters
        products={products}
        filters={filters}
        setFilters={setFilters}
      />

      <div className="layout">
        <ProductList
          products={filteredProducts}
          addToCart={addToCart}
        />
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          updateQty={updateQty}
        />
      </div>
    </div>
  );
}

export default App;





