import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteProduct } from './productSlice';
import "./ProductList.css"

const ProductList = ({ setEditable }) => {
  const { products } = useSelector((state) => state.products);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Product List</h3>
      {products.length === 0 && <p>No products yet.</p>}
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - ₹{p.price} - {p.category}
            <button onClick={() => setEditable(p)}>Edit</button>
            <button onClick={() => dispatch(deleteProduct(p.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
