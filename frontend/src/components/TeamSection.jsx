import React from 'react';
import * as Icons from 'lucide-react';

const TeamSection = () => {
  const LinkedinIcon = Icons?.Linkedin || Icons.HelpCircle;

  const team = [
    { name: 'Dr. Sarah Johnson', role: 'Chief Pharmacist', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=60' },
    { name: 'Michael Chen', role: 'Operations Director', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=60' },
    { name: 'Emily Davis', role: 'Customer Experience Lead', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=60' },
    { name: 'Dr. James Wilson', role: 'Medical Advisor', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=60' },
  ];

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6 mb-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Team</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {team.map(member => (
          <div key={member.name} className="text-center">
            <img src={member.img} alt={member.name} className="w-20 h-20 rounded-full mx-auto mb-3 object-cover" />
            <h3 className="font-medium text-gray-800">{member.name}</h3>
            <p className="text-sm text-gray-600 mb-2">{member.role}</p>
            <a href="#" className="inline-block p-1 rounded-full hover:bg-gray-100 transition">
              <LinkedinIcon size={16} className="text-blue-600" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamSection;