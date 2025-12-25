import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const InsuranceInfo = () => {
  const [isEditing, setIsEditing] = useState(false);
  const EditIcon = Icons?.Edit || Icons.HelpCircle;
  const SaveIcon = Icons?.Save || Icons.HelpCircle;
  const ShieldIcon = Icons?.Shield || Icons.HelpCircle;

  const [insurance, setInsurance] = useState({
    provider: 'Blue Cross Blue Shield',
    policyNumber: 'BCB123456789',
    groupNumber: 'GRP987654',
    validUntil: '2025-12-31',
  });

  const handleChange = e => {
    setInsurance({ ...insurance, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    // TODO: Connect insurance update API
    console.log('Insurance saved:', insurance);
    setIsEditing(false);
  };

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Insurance Information</h2>
        {!isEditing ? (
          <button onClick={() => setIsEditing(true)} className="p-2 rounded-full hover:bg-gray-100 transition">
            <EditIcon size={18} className="text-gray-600" />
          </button>
        ) : (
          <button onClick={handleSave} className="p-2 rounded-full hover:bg-gray-100 transition">
            <SaveIcon size={18} className="text-green-600" />
          </button>
        )}
      </div>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <ShieldIcon size={18} className="text-gray-400" />
          {isEditing ? (
            <input name="provider" value={insurance.provider} onChange={handleChange} className="flex-1 px-3 py-2 rounded-lg border border-gray-200 bg-white/70" />
          ) : (
            <span className="text-gray-800">{insurance.provider}</span>
          )}
        </div>
        <div>
          <label className="text-xs text-gray-500">Policy Number</label>
          {isEditing ? (
            <input name="policyNumber" value={insurance.policyNumber} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 bg-white/70" />
          ) : (
            <p className="text-gray-800 font-medium">{insurance.policyNumber}</p>
          )}
        </div>
        <div>
          <label className="text-xs text-gray-500">Group Number</label>
          {isEditing ? (
            <input name="groupNumber" value={insurance.groupNumber} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 bg-white/70" />
          ) : (
            <p className="text-gray-800 font-medium">{insurance.groupNumber}</p>
          )}
        </div>
        <div>
          <label className="text-xs text-gray-500">Valid Until</label>
          {isEditing ? (
            <input name="validUntil" type="date" value={insurance.validUntil} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 bg-white/70" />
          ) : (
            <p className="text-gray-800 font-medium">{insurance.validUntil}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default InsuranceInfo;