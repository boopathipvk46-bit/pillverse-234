import React from 'react';
import * as Icons from 'lucide-react';

const RefillButton = () => {
  const RotateCcwIcon = Icons?.RotateCcw || Icons.HelpCircle;

  const handleRefill = () => {
    // TODO: Connect refill API
    console.log('Refill requested');
  };

  return (
    <button
      onClick={handleRefill}
      className="px-4 py-2 rounded-full bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition flex items-center gap-2"
    >
      <RotateCcwIcon size={16} />
      Refill
    </button>
  );
};

export default RefillButton;