import React from 'react';
import OrderForm from '../components/OrderForm';

function AddOrder() {
  return (
    <div>
      <AddOrderFormWrapper />
    </div>
  );
}

function AddOrderFormWrapper() {
  return <OrderForm />
}

export default AddOrder;
