import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import About from '@pages/About';
import Products from '@pages/Products';
import Cart from '@pages/Cart';
import Prescriptions from '@pages/Prescriptions';
import Profile from '@pages/Profile';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/prescriptions" element={<Prescriptions />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}