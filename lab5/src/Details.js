import React, { Component } from "react";
import { Link, useParams } from "react-router-dom";
import CartContext from "./CartContext";
import Modal from "./Modal";
import products from "./products.json";

class Details extends Component {
  state = { showModal: false };

  handleAddToCart = (product, addToCart) => {
    addToCart(product);
    this.setState({ showModal: true });
  };

  closeModal = () => {
    this.setState({ showModal: false });
  };

  render() {
    const { category, id } = this.props;
    const { showModal } = this.state;
    const product = products.find((item) => item.category === category && String(item.id) === id);

    return (
      <section>
        <Link to="/">Povratak na filter</Link>
        {product ? (
          <>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <p>Cijena: {product.price} USD</p>
            <CartContext.Consumer>
              {({ addToCart }) => (
                <button type="button" onClick={() => this.handleAddToCart(product, addToCart)}>
                  Dodaj u košaricu
                </button>
              )}
            </CartContext.Consumer>
          </>
        ) : (
          <p>Proizvod nije pronađen.</p>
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
  return <Details {...params} />;
};

export default WrappedDetails;
