import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const PersonalInfo = () => {
  const [isEditing, setIsEditing] = useState(false);
  const EditIcon = Icons?.Edit || Icons.HelpCircle;
  const SaveIcon = Icons?.Save || Icons.HelpCircle;
  const UserIcon = Icons?.User || Icons.HelpCircle;
  const MailIcon = Icons?.Mail || Icons.HelpCircle;
  const PhoneIcon = Icons?.Phone || Icons.HelpCircle;

  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    dob: '1990-01-15',
    gender: 'Male',
  });

  const handleChange = e => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    // TODO: Connect profile update API
    console.log('Profile saved:', profile);
    setIsEditing(false);
  };

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Personal Information</h2>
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
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <UserIcon size={18} className="text-gray-400" />
          {isEditing ? (
            <input name="name" value={profile.name} onChange={handleChange} className="flex-1 px-3 py-2 rounded-lg border border-gray-200 bg-white/70" />
          ) : (
            <span className="text-gray-800">{profile.name}</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <MailIcon size={18} className="text-gray-400" />
          {isEditing ? (
            <input name="email" value={profile.email} onChange={handleChange} className="flex-1 px-3 py-2 rounded-lg border border-gray-200 bg-white/70" />
          ) : (
            <span className="text-gray-800">{profile.email}</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <PhoneIcon size={18} className="text-gray-400" />
          {isEditing ? (
            <input name="phone" value={profile.phone} onChange={handleChange} className="flex-1 px-3 py-2 rounded-lg border border-gray-200 bg-white/70" />
          ) : (
            <span className="text-gray-800">{profile.phone}</span>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-gray-500">Date of Birth</label>
            {isEditing ? (
              <input name="dob" type="date" value={profile.dob} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 bg-white/70" />
            ) : (
              <p className="text-gray-800">{profile.dob}</p>
            )}
          </div>
          <div>
            <label className="text-xs text-gray-500">Gender</label>
            {isEditing ? (
              <select name="gender" value={profile.gender} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 bg-white/70">
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            ) : (
              <p className="text-gray-800">{profile.gender}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfo;