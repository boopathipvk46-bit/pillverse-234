import React from 'react';
import * as Icons from 'lucide-react';

const CategoryNavigation = () => {
  const categories = [
    { name: 'All', icon: 'Grid' },
    { name: 'Medicines', icon: 'Pill' },
    { name: 'Vitamins', icon: 'Heart' },
    { name: 'Devices', icon: 'Stethoscope' },
    { name: 'Personal Care', icon: 'Sparkles' },
    { name: 'Baby Care', icon: 'Baby' },
  ];

  return (
    <div className="mb-6 overflow-x-auto">
      <div className="flex gap-4 min-w-max">
        {categories.map(cat => {
          const IconComponent = Icons?.[cat.icon] || Icons.HelpCircle;
          return (
            <button
              key={cat.name}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur shadow hover:shadow-md transition"
            >
              <IconComponent size={18} className="text-indigo-600" />
              <span className="text-sm font-medium text-gray-700">{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryNavigation;