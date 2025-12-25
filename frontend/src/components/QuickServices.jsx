import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const QuickServices = () => {
  const services = [
    { name: 'Upload Prescription', icon: 'FileText', path: '/prescriptions' },
    { name: 'Order History', icon: 'History', path: '/profile' },
    { name: 'Health Records', icon: 'Heart', path: '/profile' },
    { name: 'Book Lab Tests', icon: 'TestTube', path: '/products' },
  ];

  return (
    <section className="py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Quick Services</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {services.map(service => {
            const IconComponent = Icons?.[service.icon] || Icons.HelpCircle;
            return (
              <Link key={service.name} to={service.path} className="bg-white/60 backdrop-blur rounded-2xl shadow hover:shadow-lg transition p-6 text-center">
                <div className="flex justify-center mb-3">
                  <div className="p-3 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full">
                    <IconComponent size={28} className="text-indigo-600" />
                  </div>
                </div>
                <h3 className="font-semibold text-gray-800">{service.name}</h3>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QuickServices;