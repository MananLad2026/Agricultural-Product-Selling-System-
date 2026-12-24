import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import { CartContext } from "../contexts/CartContext";
import "./ProductPage.css";

const ProductPage = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`).then((res) =>
      setProduct(res.data)
    );
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-page">
      <div className="product-details-card">
        {product.image && (
          <img
            src={`http://localhost:5000${product.image}`}
            alt={product.name}
            className="product-img"
          />
        )}

        <div className="product-info">
          <h2>{product.name}</h2>

          {/* ✅ CATEGORY DISPLAY */}
          <p className="category">
            <strong>Category:</strong> {product.category || "Not Set"}
          </p>

          <p className="desc">
            {product.description || "No description available"}
          </p>

          <p>
            <strong>Price:</strong> ₹{product.price}
          </p>

          <p>
            <strong>Stock:</strong> {product.stock}
          </p>

          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;