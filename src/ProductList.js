import React, { useState } from "react";

const ProductList = () => {
  // 🛍️ Predefined product array
  const products = [
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Backpack", price: 500, category: "Bags" },
    { name: "Headphones", price: 1000, category: "Electronics" },
    { name: "Mouse", price: 700, category: "Electronics" },
  ];

  // 🧠 useState hook for selected category
  const [category, setCategory] = useState("All");

  // 🧮 Filter products based on selected category
  const filteredProducts =
    category === "All"
      ? products
      : products.filter((item) => item.category === category);

  // 🎨 UI rendering
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🛒 Product Listing Page</h2>

      {/* Category Filter Dropdown */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={styles.dropdown}
      >
        <option value="All">All</option>
        <option value="Stationery">Stationery</option>
        <option value="Bags">Bags</option>
        <option value="Electronics">Electronics</option>
      </select>

      {/* Product List */}
      <ul style={styles.list}>
        {filteredProducts.map((product, index) => (
          <li key={index} style={styles.item}>
            <strong>{product.name}</strong> <br />
            ₹{product.price} <br />
            <small>({product.category})</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

// 💅 Inline CSS styles
const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    marginTop: "40px",
  },
  title: {
    color: "#333",
    marginBottom: "20px",
  },
  dropdown: {
    padding: "8px",
    fontSize: "16px",
    marginBottom: "30px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px",
  },
  item: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    width: "180px",
    padding: "15px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
};

export default ProductList;
