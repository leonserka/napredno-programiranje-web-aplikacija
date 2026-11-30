import React, { useState, useEffect } from "react";
import Result from "./Result";

const SearchParams = () => {
  const [category, setCategory] = useState("beauty");
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [results, setResults] = useState([]);
  const [product, setProduct] = useState("");

  async function getCategories() {
    const productCategories = await fetch(
      "https://dummyjson.com/products/category-list"
    );

    const result = await productCategories.json();

    setCategories(result);
  }

  function getProductsByCategory() {
    setResults([]);
    setProducts([]);
    setProduct("");

    fetch(`https://dummyjson.com/products/category/${category}?limit=0`)
      .then((value) => value.json())
      .then(({ products }) => setProducts(products));
  }

  useEffect(() => {
    getCategories();
  }, []);

  useEffect(() => {
    getProductsByCategory();
  }, [category]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setResults(
          products.filter((item) => !product || item.title === product)
        );
      }}
    >
      <label>
        Kategorija: {category}
        <br />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <br />

      <label>
        Proizvod: {product}
        <br />
        <select value={product} onChange={(e) => setProduct(e.target.value)}>
          <option value="">Odaberite proizvod</option>
          {products.map((item) => (
            <option key={item.id} value={item.title}>
              {item.title}
            </option>
          ))}
        </select>
      </label>
      <br />
      <button type="submit">Filtriraj</button>
      <Result data={results} />
    </form>
  );
};

export default SearchParams;
