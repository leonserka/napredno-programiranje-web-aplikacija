import React, { Component } from "react";
import { Link, useParams } from "react-router-dom";

class Details extends Component {
  constructor(props) {
    super(props);
    this.state = { loading: true, product: null, error: "" };
  }

  componentDidMount() {
    fetch(`https://dummyjson.com/products/${this.props.id}`)
      .then((response) => {
        if (!response.ok) throw new Error("Proizvod nije pronaden.");
        return response.json();
      })
      .then((product) => {
        this.setState({ product, loading: false });
      })
      .catch((error) => {
        this.setState({ error: error.message, loading: false });
      });
  }

  render() {
    const { loading, product, error } = this.state;
    return (
      <div className="details">
        <Link to="/">Povratak na filter</Link>
        {loading && <p>Ucitavanje...</p>}
        {error && <p>{error}</p>}
        {product && (
          <div>
            <h1>{product.title}</h1>
            <img src={product.thumbnail} alt={product.title} width="200" />
            <p>{product.description}</p>
            <p>Kategorija: {product.category}</p>
            <p>Cijena: {product.price} USD</p>
            <p>Ocjena: {product.rating}</p>
            <p>Na zalihi: {product.stock}</p>
          </div>
        )}
      </div>
    );
  }
}

const WrappedDetails = (props) => {
  const params = useParams();
  return <Details key={params.id} {...props} {...params} />;
};

export default WrappedDetails;
