import React from "react";
import { useNavigate } from "react-router-dom";

const Product = (props) => {
  const navigate = useNavigate();

  return (
    <div>
      <h3>{props.title}</h3>
      <p>Cijena: {props.price.toFixed(2)} EUR</p>
      <button
        type="button"
        onClick={() => navigate(`/${encodeURIComponent(props.category)}/details/${props.id}`)}
      >
        Detalji
      </button>
    </div>
  );
};

export default Product;
