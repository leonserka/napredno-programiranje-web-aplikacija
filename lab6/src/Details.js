import React, { Component } from "react";
import { Link, useParams } from "react-router-dom";
import CartContext from "./CartContext";
import Modal from "./Modal";
import { getJson } from "./api";

class Details extends Component {
  state = { product: null, loading: true, error: "", showModal: false };

  componentDidMount() {
    const { category, id } = this.props;
    this.request = new AbortController();

    getJson("/api/products/" + encodeURIComponent(id), this.request.signal)
      .then((product) => {
        this.setState({ product: product.category === category ? product : null, loading: false });
      })
      .catch((error) => {
        if (this.request.signal.aborted) return;

        const notFound = error.status === 404 || error.status === 400;
        this.setState({ error: notFound ? "" : error.message, loading: false });
      });
  }

  componentWillUnmount() {
    this.request.abort();
  }

  handleAddToCart = (product, addToCart) => {
    addToCart(product);
    this.setState({ showModal: true });
  };

  closeModal = () => {
    this.setState({ showModal: false });
  };

  render() {
    const { product, loading, error, showModal } = this.state;

    return (
      <section>
        <Link to="/">Povratak na filter</Link>
        {loading && <p>Učitavanje...</p>}
        {error && <p role="alert">{error}</p>}
        {!loading && !error && !product && <p>Proizvod nije pronađen.</p>}

        {product && (
          <>
            <h1>{product.title}</h1>
            {product.description && <p>{product.description}</p>}
            <p>Cijena: {product.price.toFixed(2)} EUR</p>
            <p>
              Zabilježeno {product.priceDate} u katalogu{" "}
              <a href="https://prices.openfoodfacts.org/">Open Prices</a>.
            </p>
            <CartContext.Consumer>
              {({ addToCart }) => (
                <button type="button" onClick={() => this.handleAddToCart(product, addToCart)}>
                  Dodaj u košaricu
                </button>
              )}
            </CartContext.Consumer>
          </>
        )}

        {showModal && (
          <Modal onClose={this.closeModal}>
            <h2 id="modal-title">Proizvod je dodan u košaricu</h2>
            <p id="modal-question">Želiš li vidjeti trenutno stanje košarice?</p>
            <div className="modal-actions">
              <button type="button" onClick={this.closeModal}>Ne</button>
              <Link to="/cart">Da</Link>
            </div>
          </Modal>
        )}
      </section>
    );
  }
}

const WrappedDetails = () => {
  const params = useParams();
  return <Details key={params.category + "/" + params.id} {...params} />;
};

export default WrappedDetails;
