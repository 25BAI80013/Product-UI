import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

/* HOME */
function Home() {
  return (
    <div className="container">
      <h1>Welcome to Our Store</h1>
      <p>
        Discover quality products, learn about our company, and register as a
        customer to get your unique customer ID.
      </p>
    </div>
  );
}

/* ABOUT */
function About() {
  return (
    <div className="container">
      <h1>About Us</h1>
      <p>
        We are committed to delivering high-quality products with an easy and
        secure customer experience.
      </p>
    </div>
  );
}

/* PRODUCTS */
function Products() {
  return (
    <div className="container">
      <h1>Our Products</h1>

      <div className="products">
        <div className="product">
          <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8" />
          <h3>Laptop</h3>
          <p>Rs 90,000</p>
        </div>

        <div className="product">
          <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" />
          <h3>Smartphone</h3>
          <p>Rs 80,000</p>
        </div>

        <div className="product">
          <img src="https://images.unsplash.com/photo-1580894908361-967195033215" />
          <h3>Headphones</h3>
          <p>Rs 12,000</p>
        </div>

        <div className="product">
          <img src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77" />
          <h3>Sneakers</h3>
          <p>Rs 8,000</p>
        </div>
      </div>
    </div>
  );
}

/* REGISTER */
function Register() {
  const [customerId, setCustomerId] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registered!\nCustomer ID: ${customerId}\nName: ${name}`);
  };

  return (
    <div className="container">
      <h1>Customer Registration</h1>

      <form onSubmit={handleSubmit}>
        <label>Customer ID</label>
        <input
          type="text"
          required
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
        />

        <label>Full Name</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

/* APP */
export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/products">Products</Link>
        <Link to="/register">Register</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}
