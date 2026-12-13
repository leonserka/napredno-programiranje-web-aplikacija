import React, { useContext } from "react";
import { render } from "react-dom";
import { BrowserRouter as Router, Link, Routes, Route } from "react-router-dom";
import SearchParams from "./SearchParams";
import WrappedDetails from "./Details";
import Cart from "./Cart";
import CartContext, { CartProvider } from "./CartContext";

const App = () => {
  const { cartItems } = useContext(CartContext);
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <nav className="navigation">
        <Link to="/">Proizvodi</Link>
        <Link to="/cart">Košarica ({count})</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<SearchParams />} />
          <Route path="/:category/details/:id" element={<WrappedDetails />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
    </Router>
  );
};

render(
  <CartProvider>
    <App />
  </CartProvider>,
  document.getElementById("root")
);
