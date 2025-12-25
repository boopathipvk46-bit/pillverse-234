import React from 'react';
import PrescriptionStatus from './PrescriptionStatus';
import RefillButton from './RefillButton';
import * as Icons from 'lucide-react';

const PrescriptionList = () => {
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const CheckCircleIcon = Icons?.CheckCircle || Icons.HelpCircle;
  const XCircleIcon = Icons?.XCircle || Icons.HelpCircle;

  // Mock prescriptions
  const prescriptions = [
    { id: 1, medicine: 'Metformin 500mg', prescribed: '2024-05-01', status: 'active', refills: 2, dosage: '1 tablet twice daily' },
    { id: 2, medicine: 'Lisinopril 10mg', prescribed: '2024-04-15', status: 'pending', refills: 0, dosage: '1 tablet once daily' },
    { id: 3, medicine: 'Atorvastatin 20mg', prescribed: '2024-03-20', status: 'expired', refills: 0, dosage: '1 tablet at bedtime' },
  ];

  const statusConfig = {
    active: { label: 'Active', color: 'text-green-600', bg: 'bg-green-100', icon: CheckCircleIcon },
    pending: { label: 'Pending', color: 'text-yellow-600', bg: 'bg-yellow-100', icon: ClockIcon },
    expired: { label: 'Expired', color: 'text-red-600', bg: 'bg-red-100', icon: XCircleIcon },
  };

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Prescriptions</h2>
      <div className="space-y-4">
        {prescriptions.map(rx => {
          const config = statusConfig[rx.status];
          const Icon = config.icon;
          return (
            <div key={rx.id} className="border border-gray-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{rx.medicine}</h3>
                <p className="text-sm text-gray-600 mt-1">Dosage: {rx.dosage}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <span>Prescribed: {rx.prescribed}</span>
                  <span>Refills left: {rx.refills}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <PrescriptionStatus status={rx.status} />
                {rx.status === 'active' && rx.refills > 0 && <RefillButton />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PrescriptionList;