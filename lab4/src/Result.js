import React from "react";
import { useNavigate } from "react-router-dom";

const Result = ({ data }) => {
  const navigate = useNavigate();
  return (
    <div>
      <h2>Rezultati</h2>
      {!data.length && (
        <p>Nema rezultata. Odaberite filter i kliknite Filtriraj.</p>
      )}
      {data.map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>Cijena: {item.price} USD</p>
          <button type="button" onClick={() => navigate(`/details/${item.id}`)}>
            Detalji
          </button>
        </div>
      ))}
    </div>
  );
};

export default Result;
