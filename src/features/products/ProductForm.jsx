import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addProduct, editProduct } from './productSlice';
import './ProductForm.css';


const initialState = {
  name: '',
  price: '',
  category: '',
};

const ProductForm = ({ editable, setEditable }) => {
  const [form, setForm] = useState(initialState);
  const dispatch = useDispatch();

  useEffect(() => {
    if (editable) {
      setForm(editable);
    }
  }, [editable]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editable) {
      dispatch(editProduct(form));
      setEditable(null);
    } else {
      dispatch(addProduct(form));
    }
    setForm(initialState);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
      <input name="price" value={form.price} onChange={handleChange} placeholder="Price" type="number" required />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category" required />
      <button type="submit">{editable ? 'Update' : 'Add'} Product</button>
    </form>
  );
};

export default ProductForm;
