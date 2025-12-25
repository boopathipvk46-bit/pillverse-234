import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const FeaturedProducts = () => {
  const StarIcon = Icons?.Star || Icons.HelpCircle;

  // Mock featured products
  const products = [
    { id: 1, name: 'Vitamin C Tablets', price: '$12.99', rating: 4.8, image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=300&q=60' },
    { id: 2, name: 'Digital Thermometer', price: '$24.50', rating: 4.6, image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=300&q=60' },
    { id: 3, name: 'Hand Sanitizer 500ml', price: '$5.99', rating: 4.9, image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=300&q=60' },
    { id: 4, name: 'Face Masks (Pack of 50)', price: '$19.99', rating: 4.7, image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b440?auto=format&fit=crop&w=300&q=60' },
  ];

  return (
    <section className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Featured Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map(product => (
            <div key={product.id} className="bg-white/60 backdrop-blur rounded-2xl shadow hover:shadow-lg transition p-4">
              <img src={product.image} alt={product.name} className="rounded-xl w-full h-32 object-cover mb-3" />
              <h3 className="font-semibold text-gray-800 text-sm mb-1">{product.name}</h3>
              <div className="flex items-center justify-between">
                <span className="text-indigo-600 font-bold">{product.price}</span>
                <div className="flex items-center gap-1">
                  <StarIcon size={14} className="text-yellow-400 fill-current" />
                  <span className="text-xs text-gray-600">{product.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/products" className="inline-block px-6 py-2 rounded-full bg-white text-indigo-600 font-medium border border-indigo-200 hover:bg-indigo-50 transition">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;