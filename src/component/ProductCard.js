import React from 'react'

function ProductCard() {
  return (
    <div
      style={{
        width: "220px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        textAlign: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <img
        src="https://via.placeholder.com/150"
        alt="Product"
        style={{ width: "100%", borderRadius: "10px" }}
      />

      <h3>Men's T-Shirt</h3>
      <p>₹499</p>

      <button
        style={{
          backgroundColor: "#000",
          color: "#fff",
          border: "none",
          padding: "10px 15px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
