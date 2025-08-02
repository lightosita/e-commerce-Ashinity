import React from "react";
import { Link } from "react-router-dom";
import type { Shop } from "../Types/Types";
import products from "../assets/Products";

function Shop() {
  return (
    <div>
      <h3>Shop our classy products at affordable prices </h3>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>{product.slug}</Link>
            {product.inStock && " (In Stock)"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Shop;
