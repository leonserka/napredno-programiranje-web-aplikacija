import React, { Component } from "react";
import { Link, useParams } from "react-router-dom";

class Details extends Component {
  constructor(props) {
    super(props);
    this.state = { loading: true };
  }

  async componentDidMount() {
    const { category, id } = this.props;

    try {
      const response = await fetch("/api/products/" + encodeURIComponent(id));
      if (!response.ok) throw new Error("Dohvat detalja nije uspio.");

      const product = await response.json();
      this.setState({ product: product.category === category ? product : null, loading: false });
    } catch (error) {
      console.error(error);
      this.setState({ loading: false });
    }
  }

  render() {
    const { product, loading } = this.state;
    return (
      <div className="details">
        <Link to="/">Povratak na filter</Link>
        {loading && <p>Učitavanje...</p>}
        {!loading && !product && <p>Detalji nisu dostupni.</p>}

        {product && (
          <>
            <h1>{product.title}</h1>
            {product.description && <p>{product.description}</p>}
            <p>Cijena: {product.price.toFixed(2)} EUR</p>
          </>
        )}
      </div>
    );
  }
}

const WrappedDetails = (props) => {
  const params = useParams();
  // Šaljemo category i id iz URL-a kao zasebne propse u Details.
  return <Details {...props} {...params} />;
};

export default WrappedDetails;
