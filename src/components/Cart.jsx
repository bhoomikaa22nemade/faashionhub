import React, { useState, useEffect } from "react";
import "./Cart.css";

function Cart({ cartItems, removeFromCart, clearCart, totalPrice }) {
  const [quantities, setQuantities] = useState({});
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    payment: "COD",
  });


  useEffect(() => {
    const initialQuantities = cartItems.reduce((acc, item) => {
      acc[item.id] = acc[item.id] || 1;
      return acc;
    }, {});
    setQuantities(initialQuantities);
  }, [cartItems]);

  const handleQuantityChange = (id, newQty) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: newQty > 0 ? newQty : 1,
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomer({ ...customer, [name]: value });
  };

  const handlePlaceOrder = () => {
    if (
      !customer.name ||
      !customer.email ||
      !customer.phone ||
      !customer.address ||
      !customer.city ||
      !customer.pincode
    ) {
      alert("⚠️ Please fill all customer details before placing your order!");
      return;
    }

    alert(
      `✅ Order placed successfully!\n\nThank you, ${customer.name}.\nYour items will be delivered to ${customer.address}, ${customer.city}.\nPayment Mode: ${customer.payment}`
    );
    clearCart();
  };


  const getTotal = () =>
    cartItems.reduce(
      (sum, item) => sum + item.price * (quantities[item.id] || 1),
      0
    );

  return (
    <div className="cart-page">
      <h2>🛍️ Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty. Add some products!</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-info">
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>

                <div className="quantity-control">
                  <button
                    onClick={() =>
                      handleQuantityChange(item.id, quantities[item.id] - 1)
                    }
                  >
                    -
                  </button>
                  <span>{quantities[item.id]}</span>
                  <button
                    onClick={() =>
                      handleQuantityChange(item.id, quantities[item.id] + 1)
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h3>Total: ₹{getTotal()}</h3>

          <button className="checkout-btn" onClick={clearCart}>
            Clear Cart
          </button>

    
          <div className="checkout-form">
            <h3>Customer Details</h3>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={customer.name}
              onChange={handleInputChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={customer.email}
              onChange={handleInputChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={customer.phone}
              onChange={handleInputChange}
              required
            />

            <textarea
              name="address"
              placeholder="Full Address"
              value={customer.address}
              onChange={handleInputChange}
              required
            />
            <div className="address-row">
              <input
                type="text"
                name="city"
                placeholder="City"
                value={customer.city}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={customer.pincode}
                onChange={handleInputChange}
                required
              />
            </div>

            <h4>Payment Method</h4>
            <div className="payment-options">
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={customer.payment === "COD"}
                  onChange={handleInputChange}
                />
                Cash on Delivery
              </label>
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="UPI"
                  checked={customer.payment === "UPI"}
                  onChange={handleInputChange}
                />
                UPI / QR
              </label>
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="Card"
                  checked={customer.payment === "Card"}
                  onChange={handleInputChange}
                />
                Debit / Credit Card
              </label>
            </div>

            <button className="checkout-btn" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
