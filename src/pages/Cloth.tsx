import React from "react";
import { Link } from "react-router-dom";
import type { Cloth } from "../Types/Types";
import products from "../assets/Products";

function Cloth() {
  return (
    <div>
      <h3>Cloth our classy products at affordable prices </h3>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>{product.description}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Cloth;
