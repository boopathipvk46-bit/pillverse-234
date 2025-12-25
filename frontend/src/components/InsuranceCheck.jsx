import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const InsuranceCheck = () => {
  const [isVerified, setIsVerified] = useState(true);
  const ShieldIcon = Icons?.Shield || Icons.HelpCircle;
  const CheckCircleIcon = Icons?.CheckCircle || Icons.HelpCircle;
  const XCircleIcon = Icons?.XCircle || Icons.HelpCircle;

  const toggleVerification = () => {
    setIsVerified(!isVerified);
  };

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-full ${isVerified ? 'bg-green-100' : 'bg-yellow-100'}`}>
            <ShieldIcon size={20} className={isVerified ? 'text-green-600' : 'text-yellow-600'} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Insurance Verification</h3>
            <p className={`text-sm ${isVerified ? 'text-green-600' : 'text-yellow-600'}`}>
              {isVerified ? 'Verified • Save 20% on eligible items' : 'Not verified • Tap to verify'}
            </p>
          </div>
        </div>
        <button
          onClick={toggleVerification}
          className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium transition ${
            isVerified
              ? 'bg-green-100 text-green-700 hover:bg-green-200'
              : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
          }`}
        >
          {isVerified ? <CheckCircleIcon size={16} /> : <XCircleIcon size={16} />}
          {isVerified ? 'Verified' : 'Verify'}
        </button>
      </div>
    </div>
  );
};

export default InsuranceCheck;