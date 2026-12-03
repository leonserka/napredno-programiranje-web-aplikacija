import React, { Component } from "react";
import { Link, useParams } from "react-router-dom";

class Details extends Component {
  constructor(props) {
    super(props);
    this.state = { loading: true };
    // this.props = { id: props.id, category: props.category }; // Ova linija daje upozorenje. super(props) nam već daje props neznam jel ovo komentirano na predavanju ili ne??
  }

  componentDidMount() {
    fetch(
      `https://dummyjson.com/products/category/${this.props.category}?limit=0`
    )
      .then((response) => response.json())
      .then(({ products }) => {
        let filteredProducts = products.filter((product) => product.id == this.props.id);
        if (!filteredProducts.length)
          throw new Error("Proizvod nije pronađen.");
        this.setState({
          title: filteredProducts[0].title,
          description: filteredProducts[0].description,
          price: filteredProducts[0].price,
          loading: false,
        });
      })
      .catch((error) => this.setState({ error: error.message, loading: false }));
  }

  render() {
    const { loading, error, title, description, price } = this.state;
    return (
      <div className="details">
        <Link to="/">Povratak na filter</Link>
        {loading && <p>Učitavanje...</p>}
        {error && <p>{error}</p>}
        {title && (
          <div>
            <h1>{title}</h1>
            <p>{description}</p>
            <p>Cijena: {price} USD</p>
          </div>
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
