import React from 'react';
import Header from '../components/Header';
import CompanyInfo from '../components/CompanyInfo';
import ServicesOffered from '../components/ServicesOffered';
import TeamSection from '../components/TeamSection';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">About MedStore</h1>
          <p className="text-gray-600">Your trusted partner in health and wellness.</p>
        </div>
        <CompanyInfo />
        <ServicesOffered />
        <TeamSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default About;