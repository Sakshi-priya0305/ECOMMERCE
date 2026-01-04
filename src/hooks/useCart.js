import { useEffect, useState } from "react";

function useCart() {
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("cart")) || []
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = product => {
    setCart(prev => {
      const item = prev.find(i => i.id === product.id);
      if (item) {
        if (item.qty < product.stock) {
          return prev.map(i =>
            i.id === product.id ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return prev;
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = id =>
    setCart(prev => prev.filter(i => i.id !== id));

  const updateQty = (id, qty, stock) => {
    if (qty < 1 || qty > stock) return;
    setCart(prev =>
      prev.map(i =>
        i.id === id ? { ...i, qty } : i
      )
    );
  };

  return { cart, addToCart, removeFromCart, updateQty };
}

export default useCart;
