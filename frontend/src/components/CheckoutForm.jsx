import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const CheckoutForm = () => {
  const [form, setForm] = useState({
    fullName: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    // TODO: Connect checkout API
    console.log('Checkout:', form);
  };

  const CreditCardIcon = Icons?.CreditCard || Icons.HelpCircle;
  const UserIcon = Icons?.User || Icons.HelpCircle;
  const MapPinIcon = Icons?.MapPin || Icons.HelpCircle;

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Checkout Details</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm text-gray-600">Full Name</label>
          <div className="relative">
            <UserIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 bg-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              required
            />
          </div>
        </div>
        <div>
          <label className="text-sm text-gray-600">Delivery Address</label>
          <div className="relative">
            <MapPinIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="123 Main St"
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 bg-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              required
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">City</label>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="New York"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">ZIP Code</label>
            <input
              name="zip"
              value={form.zip}
              onChange={handleChange}
              placeholder="10001"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              required
            />
          </div>
        </div>
        <div>
          <label className="text-sm text-gray-600">Card Number</label>
          <div className="relative">
            <CreditCardIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              name="cardNumber"
              value={form.cardNumber}
              onChange={handleChange}
              placeholder="1234 5678 9012 3456"
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 bg-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              required
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">Expiry</label>
            <input
              name="expiry"
              value={form.expiry}
              onChange={handleChange}
              placeholder="MM/YY"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">CVV</label>
            <input
              name="cvv"
              value={form.cvv}
              onChange={handleChange}
              placeholder="123"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              required
            />
          </div>
        </div>
        <button type="submit" className="w-full py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition">
          Place Order
        </button>
      </form>
    </div>
  );
};

export default CheckoutForm;