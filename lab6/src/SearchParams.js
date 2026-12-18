import React, { useEffect, useState } from "react";
import Result from "./Result";

const SearchParams = () => {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [results, setResults] = useState([]);

  async function getCategories() {
    const productCategories = await fetch("/api/categories");

    const result = await productCategories.json();

    setCategories(result);
    setCategory(result[0] || "");
  }

  async function getProductsByCategory() {
    if (!category) return;

    setResults([]);
    setProducts([]);
    setProductId("");

    const response = await fetch("/api/products?category=" + encodeURIComponent(category));
    if (!response.ok) throw new Error("Dohvat proizvoda nije uspio.");

    const json = await response.json();
    setProducts(json);
  }

  useEffect(() => {
    getCategories().catch(console.error);
  }, []); // učita kategorije pri prvom prikazu

  useEffect(() => {
    getProductsByCategory().catch(console.error);
  }, [category]); // učita proizvode kad se promijeni kategorija

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // Filtriramo listu koju smo već dohvatili.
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
