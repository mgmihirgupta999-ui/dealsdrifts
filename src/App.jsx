import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ProductList from './components/ProductList';
import OrderList from './components/OrderList';

export default function App(){
  return (
    <BrowserRouter>
      <nav className="topnav">
        <Link to="/">Dashboard</Link>
        <Link to="/products">Products</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/login">Login</Link>
      </nav>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/" element={<Dashboard/>} />
        <Route path="/products" element={<ProductList/>} />
        <Route path="/orders" element={<OrderList/>} />
      </Routes>
    </BrowserRouter>
  );
}
