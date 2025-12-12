import React, { useState } from "react";
import { useNavigate } from "react-router-dom";  // Import useNavigate
import { useCart } from "../context/CartContext";
import "../CSS/Cart.css";

const Cart = () => {
  const navigate = useNavigate();  // Initialize navigate here
  const { cart, removeFromCart, updateQuantity } = useCart();
  const [errorMessage, setErrorMessage] = useState("");

  // Calculate total price
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleQuantityChange = (id, newQuantity, stock_quantity) => {
    if (newQuantity > stock_quantity) {
      setErrorMessage("We are out of stock. We will restock as fast as we can!");
    } else {
      setErrorMessage(""); // Clear message when valid
      updateQuantity(id, newQuantity, stock_quantity);
    }
  };

  const handleCheckout = () => {
    navigate("/checkout"); 
  };

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-image" />
              <div className="cart-details">
                <h3>{item.name}</h3>
                <p>Price: {item.price} USD</p>
                <p>Available Stock: {item.stock_quantity}</p>
                <div className="cart-quantity">
                  <button onClick={() => handleQuantityChange(item.id, item.quantity - 1, item.stock_quantity)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleQuantityChange(item.id, item.quantity + 1, item.stock_quantity)}>+</button>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}
          <h3>Total: {totalPrice.toFixed(2)} USD</h3>

          <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
        </div>
      )}

      {errorMessage && <p className="error-message">{errorMessage}</p>}
    </div>
  );
};

export default Cart;
