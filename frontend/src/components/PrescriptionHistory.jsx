import React from 'react';
import PrescriptionStatus from './PrescriptionStatus';
import RefillButton from './RefillButton';
import * as Icons from 'lucide-react';

const PrescriptionHistory = () => {
  const PillIcon = Icons?.Pill || Icons.HelpCircle;

  // Mock prescription history
  const prescriptions = [
    { id: 1, medicine: 'Metformin 500mg', prescribed: '2024-05-01', status: 'active', refills: 2, nextRefill: '2024-07-01' },
    { id: 2, medicine: 'Lisinopril 10mg', prescribed: '2024-04-15', status: 'active', refills: 1, nextRefill: '2024-06-15' },
    { id: 3, medicine: 'Atorvastatin 20mg', prescribed: '2024-03-20', status: 'expired', refills: 0, nextRefill: null },
  ];

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Prescription History</h2>
      <div className="space-y-4">
        {prescriptions.map(rx => (
          <div key={rx.id} className="border border-gray-200 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100">
                <PillIcon size={20} className="text-indigo-600" />
              </div>
              <div>
                <p className="font-medium text-gray-800">{rx.medicine}</p>
                <p className="text-sm text-gray-600">Prescribed: {rx.prescribed}</p>
                {rx.nextRefill && <p className="text-xs text-gray-500">Next refill: {rx.nextRefill}</p>}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <PrescriptionStatus status={rx.status} />
              {rx.status === 'active' && rx.refills > 0 && <RefillButton />}
            </div>
          </div>
        ))}
      </div>
      <button className="mt-4 text-sm text-indigo-600 hover:text-indigo-700 font-medium">View All Prescriptions</button>
    </div>
  );
};

export default PrescriptionHistory;