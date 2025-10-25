
  
import React, { useState } from "react";

function Login({ onSubmit }) {
  const [credentials, setCredentials] = useState({ name:"",contact:"",email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((c) => ({ ...c, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const {name,contact, email, password } = credentials;
    if (!email || !password) {
      setError("Email and password are required");
      return;
    }
    setError("");
    onSubmit(credentials); 
  };

  return (
    <div>
    <form onSubmit={handleSubmit} style={{ maxWidth: 360, marginTop:'2rem',marginLeft:'27rem'}}>
      <h2>Login</h2>
      <div className="mb-3">
        <label>Name</label>
        <input type="name" name="name" value={credentials.name} onChange={handleChange} className="form-control" placeholder="Enter your name"/>
      </div>
      <div className="mb-3">
        <label>Contact</label>
        <input type="number" name="contact" value={credentials.name} onChange={handleChange} className="form-control" placeholder="Enter contact number"/>
      </div>

      <div className="mb-3">
        <label>Email</label>
        <input type="email" name="email" value={credentials.email} onChange={handleChange} className="form-control"placeholder="Enter email"/>
      </div>

      <div className="mb-3">
        <label>Password</label>
        <input type="password" name="password" value={credentials.password} onChange={handleChange} className="form-control" placeholder="Enter password"/>
      </div>
 
      {error && <div style={{ color: "red", marginBottom: 10 }}>{error}</div>}

      <button type="submit" className="btn btn-primary w-100">
        Submit
      </button>
    </form>  
      <div>
      <footer className="main-footer">
      <div className="footer-top">
        <div className="footer-col brand">
          <h2>🍉 FRESH FRUIT</h2>
          <p>Delivering the best fruits & veggies fresh from the farm. Trust us for quality, freshness, and fast delivery.</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/shop">Shop Now</a></li>
            <li><a href="/offers">Today's Offers</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/careers">Careers</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Customer Support</h4>
          <ul>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/returns">Return Policy</a></li>
            <li><a href="/shipping">Shipping Info</a></li>
            <li><a href="/contact">Contact Support</a></li>
          </ul>
        </div>

        <div className="footer-col newsletter">
          <h4>Join Newsletter</h4>
          <p>Stay updated with our weekly deals and health tips!</p>
          <form>
            <input type="email" placeholder="Your email address" />
            <button type="submit">Subscribe</button>
          </form>

          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">🌐</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">🐦</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">📸</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">▶️</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} FRESH FRUIT. All rights reserved. | Designed with ❤️</p>
      </div>
    </footer>
    </div>
    </div>
    
  );
}
export default Login;
