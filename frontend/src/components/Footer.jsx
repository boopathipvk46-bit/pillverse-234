import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Footer = () => {
  const FacebookIcon = Icons?.Facebook || Icons.HelpCircle;
  const TwitterIcon = Icons?.Twitter || Icons.HelpCircle;
  const InstagramIcon = Icons?.Instagram || Icons.HelpCircle;

  return (
    <footer className="bg-white/70 backdrop-blur border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          <div>
            <h3 className="font-bold text-gray-800 mb-3">Company</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link to="/about" className="hover:text-indigo-600">About Us</Link></li>
              <li><Link to="/about" className="hover:text-indigo-600">Contact</Link></li>
              <li><Link to="/about" className="hover:text-indigo-600">Careers</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-800 mb-3">Services</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link to="/prescriptions" className="hover:text-indigo-600">Prescriptions</Link></li>
              <li><Link to="/products" className="hover:text-indigo-600">Products</Link></li>
              <li><Link to="/profile" className="hover:text-indigo-600">Health Records</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-800 mb-3">Support</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link to="/about" className="hover:text-indigo-600">Help Center</Link></li>
              <li><Link to="/about" className="hover:text-indigo-600">Privacy Policy</Link></li>
              <li><Link to="/about" className="hover:text-indigo-600">Terms</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-800 mb-3">Follow Us</h3>
            <div className="flex space-x-3">
              <a href="#" className="p-2 rounded-full bg-gray-100 hover:bg-indigo-100 transition"><FacebookIcon size={18} className="text-gray-700" /></a>
              <a href="#" className="p-2 rounded-full bg-gray-100 hover:bg-indigo-100 transition"><TwitterIcon size={18} className="text-gray-700" /></a>
              <a href="#" className="p-2 rounded-full bg-gray-100 hover:bg-indigo-100 transition"><InstagramIcon size={18} className="text-gray-700" /></a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-200 text-center text-xs text-gray-500">
          © 2024 MedStore. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;