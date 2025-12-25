import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const CartItems = () => {
  const [items, setItems] = useState([
    { id: 1, name: 'Vitamin C Tablets', qty: 2, price: 12.99, image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=200&q=60' },
    { id: 2, name: 'Digital Thermometer', qty: 1, price: 24.50, image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=200&q=60' },
    { id: 3, name: 'Hand Sanitizer 500ml', qty: 3, price: 5.99, image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=200&q=60' },
  ]);

  const TrashIcon = Icons?.Trash2 || Icons.HelpCircle;
  const PlusIcon = Icons?.Plus || Icons.HelpCircle;
  const MinusIcon = Icons?.Minus || Icons.HelpCircle;

  const updateQty = (id, delta) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  const removeItem = id => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Cart Items</h2>
      <div className="space-y-4">
        {items.map(item => (
          <div key={item.id} className="flex items-center gap-4 border-b border-gray-200 pb-4 last:border-0">
            <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">{item.name}</h3>
              <p className="text-sm text-gray-600">${item.price.toFixed(2)} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQty(item.id, -1)} className="p-1 rounded-full hover:bg-gray-100 transition">
                <MinusIcon size={16} className="text-gray-600" />
              </button>
              <span className="w-8 text-center font-medium">{item.qty}</span>
              <button onClick={() => updateQty(item.id, 1)} className="p-1 rounded-full hover:bg-gray-100 transition">
                <PlusIcon size={16} className="text-gray-600" />
              </button>
            </div>
            <div className="text-right">
              <p className="font-semibold text-gray-800">${(item.price * item.qty).toFixed(2)}</p>
            </div>
            <button onClick={() => removeItem(item.id)} className="p-2 rounded-full hover:bg-red-50 transition">
              <TrashIcon size={18} className="text-red-500" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CartItems;