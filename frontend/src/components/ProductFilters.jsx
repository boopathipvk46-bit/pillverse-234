import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const ProductFilters = () => {
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [brands, setBrands] = useState([]);
  const ChevronDownIcon = Icons?.ChevronDown || Icons.HelpCircle;

  const brandOptions = ['Himalaya', 'Dabur', 'Cipla', 'Sun Pharma', 'GSK'];

  const toggleBrand = brand => {
    setBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-4 space-y-6">
      <div>
        <h3 className="font-semibold text-gray-800 mb-2">Price Range</h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white/70"
          />
          <span className="text-gray-500">-</span>
          <input
            type="number"
            placeholder="Max"
            className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white/70"
          />
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-800 mb-2">Brands</h3>
        <div className="space-y-2">
          {brandOptions.map(brand => (
            <label key={brand} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={brands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="rounded text-indigo-600 focus:ring-indigo-400"
              />
              <span className="text-sm text-gray-700">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-800 mb-2">Discount</h3>
        <select className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <option>All</option>
          <option>10% or more</option>
          <option>20% or more</option>
          <option>30% or more</option>
        </select>
      </div>

      <button className="w-full py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition">
        Apply Filters
      </button>
    </div>
  );
};

export default ProductFilters;