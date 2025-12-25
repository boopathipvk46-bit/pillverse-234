import React from 'react';
import * as Icons from 'lucide-react';

const OrderSummary = () => {
  const TruckIcon = Icons?.Truck || Icons.HelpCircle;

  const subtotal = 68.45;
  const discount = 5.00;
  const shipping = 4.99;
  const tax = 5.48;
  const total = subtotal - discount + shipping + tax;

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6 sticky top-24">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Order Summary</h2>
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium text-gray-800">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Discount</span>
          <span className="font-medium text-green-600">-${discount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          <span className="font-medium text-gray-800">${shipping.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Tax</span>
          <span className="font-medium text-gray-800">${tax.toFixed(2)}</span>
        </div>
        <div className="border-t border-gray-200 pt-3">
          <div className="flex justify-between">
            <span className="font-semibold text-gray-800">Total</span>
            <span className="font-bold text-lg text-indigo-600">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      <div className="mt-4 p-3 bg-green-50 rounded-lg flex items-center gap-2">
        <TruckIcon size={16} className="text-green-600" />
        <p className="text-xs text-green-700">Free shipping on orders over $50</p>
      </div>
      <button className="mt-4 w-full py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition">
        Proceed to Payment
      </button>
      <p className="mt-3 text-xs text-gray-500 text-center">30-day return policy • Secure checkout</p>
    </div>
  );
};

export default OrderSummary;