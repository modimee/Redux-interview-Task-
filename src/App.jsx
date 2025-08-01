import React, { useState } from 'react';
import ProductForm from './features/products/ProductForm';
import ProductList from './features/products/ProductList';

const App = () => {
  const [editable, setEditable] = useState(null);

  return (
    <div>
      <h1> Product Form</h1>
      <ProductForm editable={editable} setEditable={setEditable} />
      <ProductList setEditable={setEditable} />
    </div>
  );
};

export default App;
