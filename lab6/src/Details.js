import React, { Component } from "react";
import { Link, useParams } from "react-router-dom";
import { getJson } from "./api";

class Details extends Component {
  constructor(props) {
    super(props);
    this.state = { loading: true };
  }

  componentDidMount() {
    const { category, id } = this.props;

    getJson("/api/products/" + encodeURIComponent(id))
      .then((product) => {
        this.setState({ product: product.category === category ? product : null, loading: false });
      })
      .catch((error) => {
        console.error(error);
        this.setState({ loading: false });
      });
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
  return <Details {...props} {...params} />;
};

export default WrappedDetails;
