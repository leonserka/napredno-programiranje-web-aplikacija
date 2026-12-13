import React from "react";
import Product from "./Product";

const Result = ({ data, category }) => {
  return (
    <div>
      {data.map((item) => (
        <Product key={item.id} title={item.title} category={category}
          id={item.id} price={item.price} />
      ))}
    </div>
  );
};

export default Result;
