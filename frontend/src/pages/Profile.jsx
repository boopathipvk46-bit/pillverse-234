import React from 'react';
import Header from '../components/Header';
import PersonalInfo from '../components/PersonalInfo';
import OrderHistory from '../components/OrderHistory';
import PrescriptionHistory from '../components/PrescriptionHistory';
import InsuranceInfo from '../components/InsuranceInfo';
import Footer from '../components/Footer';

const Profile = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Profile</h1>
          <p className="text-gray-600">Manage your account, orders and health information.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <PersonalInfo />
            <InsuranceInfo />
          </div>
          <div className="lg:col-span-2 space-y-6">
            <OrderHistory />
            <PrescriptionHistory />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;