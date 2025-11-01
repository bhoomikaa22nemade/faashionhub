import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Cart from "./components/Cart";
import useCart from "./useCart";
import About from "./components/About";
import "./App.css";

function App() {
  const { cart, addToCart, removeFromCart, clearCart, totalPrice } = useCart();

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/men" element={<Men addToCart={addToCart} />} />
        <Route path="/women" element={<Women addToCart={addToCart} />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cart}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
              totalPrice={totalPrice}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
