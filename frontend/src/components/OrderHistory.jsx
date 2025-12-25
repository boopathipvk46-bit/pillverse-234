import React from 'react';
import * as Icons from 'lucide-react';

const OrderHistory = () => {
  const PackageIcon = Icons?.Package || Icons.HelpCircle;
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const CheckCircleIcon = Icons?.CheckCircle || Icons.HelpCircle;

  // Mock orders
  const orders = [
    { id: 1, date: '2024-06-10', status: 'delivered', total: '$45.99', items: 3 },
    { id: 2, date: '2024-06-05', status: 'shipped', total: '$28.50', items: 2 },
    { id: 3, date: '2024-05-28', status: 'delivered', total: '$62.00', items: 5 },
  ];

  const statusConfig = {
    delivered: { label: 'Delivered', color: 'text-green-600', bg: 'bg-green-100', icon: CheckCircleIcon },
    shipped: { label: 'Shipped', color: 'text-blue-600', bg: 'bg-blue-100', icon: PackageIcon },
    processing: { label: 'Processing', color: 'text-yellow-600', bg: 'bg-yellow-100', icon: ClockIcon },
  };

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Order History</h2>
      <div className="space-y-4">
        {orders.map(order => {
          const config = statusConfig[order.status] || statusConfig.processing;
          const Icon = config.icon;
          return (
            <div key={order.id} className="border border-gray-200 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-full ${config.bg}`}>
                  <Icon size={20} className={config.color} />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Order #{order.id}</p>
                  <p className="text-sm text-gray-600">{order.items} items • {order.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-800">{order.total}</p>
                <span className={`text-xs px-2 py-1 rounded-full ${config.bg} ${config.color}`}>{config.label}</span>
              </div>
            </div>
          );
        })}
      </div>
      <button className="mt-4 text-sm text-indigo-600 hover:text-indigo-700 font-medium">View All Orders</button>
    </div>
  );
};

export default OrderHistory;