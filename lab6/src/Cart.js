import React, { useContext } from "react";
import CartContext from "./CartContext";

const Cart = () => {
  const { cartItems } = useContext(CartContext);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section>
      <h1>Košarica</h1>
      {cartItems.length === 0 ? (
        <p>Košarica je prazna.</p>
      ) : (
        <>
          <ul className="cart-items">
            {cartItems.map((item) => (
              <li key={item.id}>
                <strong>{item.title}</strong>
                <span>Količina: {item.quantity}</span>
                <span>{(item.price * item.quantity).toFixed(2)} EUR</span>
              </li>
            ))}
          </ul>
          <p><strong>Ukupno: {total.toFixed(2)} EUR</strong></p>
        </>
      )}
    </section>
  );
};

export default Cart;
