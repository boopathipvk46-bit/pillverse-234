import React from 'react';
import * as Icons from 'lucide-react';

const ServicesOffered = () => {
  const services = [
    { title: 'Online Pharmacy', desc: 'Order medicines and health products online with doorstep delivery.', icon: 'Truck' },
    { title: 'Prescription Management', desc: 'Upload, track, and refill prescriptions easily through our platform.', icon: 'FileText' },
    { title: 'Health Consultations', desc: 'Connect with licensed pharmacists and healthcare professionals.', icon: 'Stethoscope' },
    { title: 'Lab Test Booking', desc: 'Schedule lab tests and health checkups at partnered centers.', icon: 'TestTube' },
    { title: 'Insurance Support', desc: 'We accept most major insurance plans for eligible medications.', icon: 'Shield' },
    { title: 'Wellness Products', desc: 'Wide range of vitamins, supplements, and personal care items.', icon: 'Heart' },
  ];

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6 mb-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map(service => {
          const IconComponent = Icons?.[service.icon] || Icons.HelpCircle;
          return (
            <div key={service.title} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition">
              <div className="p-2 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full w-12 h-12 flex items-center justify-center mb-3">
                <IconComponent size={20} className="text-indigo-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">{service.title}</h3>
              <p className="text-sm text-gray-600">{service.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ServicesOffered;