import { useState } from "react";

function useCart() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {

    if (!cart.find((item) => item.id === product.id)) {
      setCart([...cart, product]);
    } else {
      alert("Item already in cart!");
    }
  };

  const removeFromCart = (product) => {
    setCart(cart.filter((item) => item.id !== product.id));
  };

  const clearCart = () => setCart([]);

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return { cart, addToCart, removeFromCart, clearCart, totalPrice };
}

export default useCart;
