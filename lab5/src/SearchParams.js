import React, { useState } from "react";
import Result from "./Result";
import products from "./products.json";

const categories = [...new Set(products.map((item) => item.category))];

const SearchParams = () => {
  const [category, setCategory] = useState("beauty");
  const [productId, setProductId] = useState("");
  const [results, setResults] = useState([]);
  const categoryProducts = products.filter((item) => item.category === category);

  function changeCategory(e) {
    setCategory(e.target.value);
    setProductId("");
    setResults([]);
  }

  function filterProducts(e) {
    e.preventDefault();
    setResults(categoryProducts.filter((item) => !productId || String(item.id) === productId));
  }

  return (
    <>
      <h1>Proizvodi</h1>
      <form onSubmit={filterProducts}>
        <div className="filters">
          <label>
            Kategorija
            <select value={category} onChange={changeCategory}>
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>

          <label>
            Proizvod
            <select value={productId} onChange={(e) => setProductId(e.target.value)}>
              <option value="">Odaberite proizvod</option>
              {categoryProducts.map((item) => (
                <option key={item.id} value={item.id}>{item.title}</option>
              ))}
            </select>
          </label>
          <button type="submit">Filtriraj</button>
        </div>
        <Result data={results} category={category} />
      </form>
    </>
  );
};

export default SearchParams;
