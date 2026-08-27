import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <h1>O2C Order Release</h1>
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/add-order">Add Order</Link>
      </div>
    </nav>
  );
}

export default Navbar;
