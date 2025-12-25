import React from 'react';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import CategoryNavigation from '../components/CategoryNavigation';
import ProductFilters from '../components/ProductFilters';
import ProductGrid from '../components/ProductGrid';
import Footer from '../components/Footer';

const Products = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <SearchBar />
        <CategoryNavigation />
        <div className="flex flex-col md:flex-row gap-6">
          <aside className="md:w-64">
            <ProductFilters />
          </aside>
          <div className="flex-1">
            <ProductGrid />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Products;