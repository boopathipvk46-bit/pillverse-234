import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const HeroSection = () => {
  const SearchIcon = Icons?.Search || Icons.HelpCircle;
  const ArrowRightIcon = Icons?.ArrowRight || Icons.HelpCircle;

  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-4">
          Your Health, <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Delivered</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Fast, reliable pharmacy services and wellness products delivered to your doorstep.
        </p>

        <div className="max-w-xl mx-auto relative">
          <input
            type="text"
            placeholder="Search medicines, wellness products..."
            className="w-full px-5 py-4 pr-12 rounded-full shadow-lg bg-white/80 backdrop-blur border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button className="absolute right-2 top-2 p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition">
            <SearchIcon size={20} />
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/products"
            className="px-6 py-3 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition flex items-center gap-2"
          >
            Shop Now <ArrowRightIcon size={18} />
          </Link>
          <Link
            to="/prescriptions"
            className="px-6 py-3 rounded-full bg-white text-indigo-600 font-medium border border-indigo-200 hover:bg-indigo-50 transition"
          >
            Upload Prescription
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;