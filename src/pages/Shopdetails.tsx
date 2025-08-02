import React from "react";
import { useParams } from "react-router-dom";
import products from "../assets/Products";
import type { Shop } from "../Types/Types.ts";

function Shopdetails() {
  const { productId } = useParams<string>(); // Get the 'productId' from the URL
  const product = products.find(
    (item) => item.id === parseInt(productId || "", 10)
  ) as Shop | undefined;

  if (!product) {
    return (
      <div>
        <p>Product not found.</p>
      </div>
    );
  }
  //if the product is found it shows the return part

  return (
    <div>
      <h1>Product Details: {product.slug}</h1>
      <p>
        <strong>Product ID:</strong> {product.id}
      </p>
      <p>
        <strong>Description:</strong> {product.description}
      </p>
      <p>
        <strong>Price:</strong> ${product.price}
      </p>
      <p>
        <strong>Availability:{""}</strong>
        {product.inStock ? "in stock" : "not in stock"}
      </p>
    </div>
  );
}

export default Shopdetails;
