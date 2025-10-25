import React, { useState } from 'react';

const Form = () => {
  const [product, setProduct] = useState({
    name: '',
    category: '',
    price: '',
    image: '',
    description: ''
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Product submitted:', product);
    alert('Product added successfully!');
    // Reset form
    setProduct({
      name: '',
      category: '',
      price: '',
      image: '',
      description: ''
    });
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Add New Product</h3>
      <form onSubmit={handleSubmit} className="shadow p-4 rounded bg-light">
        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input type="text" className="form-control" name="name" value={product.name} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Category</label>
          <select className="form-select" name="category" value={product.category} onChange={handleChange} required>
            <option value="">Select Category</option>
            <option value="Fruit">Fruit</option>
            <option value="Juice">Juice</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Price (₹)</label>
          <input type="number" className="form-control" name="price" value={product.price} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Image URL</label>
          <input type="url" className="form-control" name="image" value={product.image} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea className="form-control" rows="3" name="description" value={product.description} onChange={handleChange}></textarea>
        </div>

        <button type="submit" className="btn btn-success w-100">Add Product</button>
      </form>
    </div>
  );
};

export default Form;
