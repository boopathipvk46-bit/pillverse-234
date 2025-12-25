import React from 'react';
import * as Icons from 'lucide-react';

const CompanyInfo = () => {
  const HeartIcon = Icons?.Heart || Icons.HelpCircle;
  const UsersIcon = Icons?.Users || Icons.HelpCircle;
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6 mb-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Story</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="text-gray-700 mb-4">
            Founded in 2020, MedStore has been at the forefront of digital healthcare, providing safe, reliable, and convenient access to medications and health products.
          </p>
          <p className="text-gray-700">
            Our mission is to make healthcare accessible to everyone, everywhere. We combine cutting-edge technology with pharmaceutical expertise to deliver the best possible service.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="p-3 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full w-16 h-16 mx-auto mb-2 flex items-center justify-center">
              <HeartIcon size={24} className="text-indigo-600" />
            </div>
            <p className="text-2xl font-bold text-gray-800">50K+</p>
            <p className="text-xs text-gray-600">Happy Customers</p>
          </div>
          <div className="text-center">
            <div className="p-3 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full w-16 h-16 mx-auto mb-2 flex items-center justify-center">
              <UsersIcon size={24} className="text-indigo-600" />
            </div>
            <p className="text-2xl font-bold text-gray-800">200+</p>
            <p className="text-xs text-gray-600">Team Members</p>
          </div>
          <div className="text-center">
            <div className="p-3 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full w-16 h-16 mx-auto mb-2 flex items-center justify-center">
              <ClockIcon size={24} className="text-indigo-600" />
            </div>
            <p className="text-2xl font-bold text-gray-800">24/7</p>
            <p className="text-xs text-gray-600">Support</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyInfo;