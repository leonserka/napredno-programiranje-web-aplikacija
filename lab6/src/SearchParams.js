import React, { useEffect, useState } from "react";
import Result from "./Result";
import { getJson } from "./api";

const SearchParams = () => {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [results, setResults] = useState([]);

  async function getCategories() {
    const data = await getJson("/api/categories");
    setCategories(data);
    setCategory(data[0] || "");
  }

  function getProductsByCategory() {
    if (!category) return;

    setResults([]);
    setProducts([]);
    setProductId("");

    getJson("/api/products?category=" + encodeURIComponent(category))
      .then(setProducts)
      .catch(console.error);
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
        setResults(products.filter((item) => !productId || item.id === productId));
      }}
    >
      <label>
        Kategorija: {category}
        <br />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </label>
      <br />

      <label>
        Proizvod: {products.find((item) => item.id === productId)?.title}
        <br />
        <select value={productId} onChange={(e) => setProductId(e.target.value)}>
          <option value="">Odaberite proizvod</option>
          {products.map((item) => (
            <option key={item.id} value={item.id}>{item.title}</option>
          ))}
        </select>
      </label>
      <br />
      <button type="submit">Filtriraj</button>
      <Result data={results} category={category} />
    </form>
  );
};

export default SearchParams;
