import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const ProductGrid = () => {
  const HeartIcon = Icons?.Heart || Icons.HelpCircle;
  const ShoppingCartIcon = Icons?.ShoppingCart || Icons.HelpCircle;
  const StarIcon = Icons?.Star || Icons.HelpCircle;

  // Mock products
  const products = [
    { id: 1, name: 'Paracetamol 500mg', price: '$2.99', oldPrice: '$4.50', rating: 4.7, image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=400&q=60' },
    { id: 2, name: 'Digital BP Monitor', price: '$39.99', oldPrice: '$49.99', rating: 4.6, image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=400&q=60' },
    { id: 3, name: 'Vitamin D3 1000IU', price: '$8.49', oldPrice: '$10.99', rating: 4.8, image: 'https://images.unsplash.com/photo-1595475038665-8de272254d0c?auto=format&fit=crop&w=400&q=60' },
    { id: 4, name: 'Hand Sanitizer 200ml', price: '$3.99', oldPrice: '$5.50', rating: 4.9, image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=400&q=60' },
    { id: 5, name: 'Face Mask N95', price: '$1.99', oldPrice: '$2.99', rating: 4.5, image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b440?auto=format&fit=crop&w=400&q=60' },
    { id: 6, name: 'Zinc Tablets 50mg', price: '$6.49', oldPrice: '$8.99', rating: 4.7, image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&w=400&q=60' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-gray-600">6 products found</p>
        <select className="px-3 py-2 rounded-lg border border-gray-200 bg-white/70 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <option>Sort by: Popularity</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Rating</option>
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white/60 backdrop-blur rounded-2xl shadow hover:shadow-lg transition p-4">
            <div className="relative mb-3">
              <img src={product.image} alt={product.name} className="rounded-xl w-full h-40 object-cover" />
              <button className="absolute top-2 right-2 p-2 rounded-full bg-white/70 backdrop-blur hover:bg-white transition">
                <HeartIcon size={18} className="text-gray-600 hover:text-red-500" />
              </button>
            </div>
            <h3 className="font-semibold text-gray-800 text-sm mb-1">{product.name}</h3>
            <div className="flex items-center gap-1 mb-2">
              <StarIcon size={14} className="text-yellow-400 fill-current" />
              <span className="text-xs text-gray-600">{product.rating}</span>
            </div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-indigo-600 font-bold">{product.price}</span>
                <span className="text-xs text-gray-500 line-through ml-2">{product.oldPrice}</span>
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Save 20%</span>
            </div>
            <button className="w-full py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition flex items-center justify-center gap-2">
              <ShoppingCartIcon size={16} /> Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;