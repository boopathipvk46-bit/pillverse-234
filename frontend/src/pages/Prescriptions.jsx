import React from 'react';
import Header from '../components/Header';
import PrescriptionUpload from '../components/PrescriptionUpload';
import PrescriptionList from '../components/PrescriptionList';
import Footer from '../components/Footer';

const Prescriptions = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Manage Prescriptions</h1>
          <p className="text-gray-600">Upload, track and refill your prescriptions easily.</p>
        </div>
        <PrescriptionUpload />
        <PrescriptionList />
      </main>
      <Footer />
    </div>
  );
};

export default Prescriptions;