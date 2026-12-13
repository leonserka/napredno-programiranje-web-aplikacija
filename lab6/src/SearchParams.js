import React, { useEffect, useState } from "react";
import Result from "./Result";
import { getJson } from "./api";

const SearchParams = () => {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [results, setResults] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    getJson("/api/categories", controller.signal)
      .then((data) => {
        setCategories(data);
        setCategory(data[0] || "");
      })
      .catch(() => {
        if (!controller.signal.aborted) setError("Kategorije se nisu mogle učitati.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingCategories(false);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!category) return;
    const controller = new AbortController();
    setLoadingProducts(true);

    getJson("/api/products?category=" + encodeURIComponent(category), controller.signal)
      .then(setProducts)
      .catch(() => {
        if (!controller.signal.aborted) setError("Proizvodi se nisu mogli učitati.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingProducts(false);
      });

    return () => controller.abort();
  }, [category]);

  function changeCategory(e) {
    setCategory(e.target.value);
    setProductId("");
    setProducts([]);
    setResults([]);
    setError("");
  }

  function filterProducts(e) {
    e.preventDefault();
    setResults(products.filter((item) => !productId || item.id === productId));
  }

  return (
    <>
      <h1>Proizvodi</h1>
      {error && <p role="alert">{error}</p>}
      {loadingCategories && <p>Učitavanje kategorija...</p>}
      {!loadingCategories && !error && !categories.length && <p>U bazi još nema proizvoda.</p>}

      <form onSubmit={filterProducts}>
        <div className="filters">
          <div className="filter-field">
            <label htmlFor="category">Kategorija</label>
            <select id="category" value={category} onChange={changeCategory} disabled={!categories.length}>
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="product">Proizvod</label>
            <select
              id="product"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              disabled={!products.length}
            >
              <option value="">Odaberite proizvod</option>
              {products.map((item) => (
                <option key={item.id} value={item.id}>{item.title}</option>
              ))}
            </select>
          </div>
          <button type="submit" disabled={!products.length}>Filtriraj</button>
        </div>
        {loadingProducts && <p>Učitavanje proizvoda...</p>}
        <Result data={results} category={category} />
      </form>
    </>
  );
};

export default SearchParams;
