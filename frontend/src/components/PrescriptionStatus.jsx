import React from 'react';
import * as Icons from 'lucide-react';

const PrescriptionStatus = ({ status }) => {
  const statusConfig = {
    active: { label: 'Active', color: 'text-green-600', bg: 'bg-green-100', icon: 'CheckCircle' },
    pending: { label: 'Pending', color: 'text-yellow-600', bg: 'bg-yellow-100', icon: 'Clock' },
    expired: { label: 'Expired', color: 'text-red-600', bg: 'bg-red-100', icon: 'XCircle' },
  };

  const config = statusConfig[status] || statusConfig.pending;
  const IconComponent = Icons?.[config.icon] || Icons.HelpCircle;

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.color}`}>
      <IconComponent size={14} />
      {config.label}
    </span>
  );
};

export default PrescriptionStatus;