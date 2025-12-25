import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturedProducts from '../components/FeaturedProducts';
import QuickServices from '../components/QuickServices';
import NewsletterSignup from '../components/NewsletterSignup';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main>
        <HeroSection />
        <FeaturedProducts />
        <QuickServices />
        <NewsletterSignup />
      </main>
      <Footer />
    </div>
  );
};

export default Home;