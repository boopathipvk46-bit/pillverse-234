import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const SearchIcon = Icons?.Search || Icons.HelpCircle;

  const handleSearch = e => {
    e.preventDefault();
    // TODO: Connect search API
    console.log('Search query:', query);
  };

  return (
    <form onSubmit={handleSearch} className="mb-6">
      <div className="relative max-w-xl mx-auto">
        <input
          type="text"
          placeholder="Search medicines, wellness products..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="w-full px-5 py-3 pl-12 rounded-full shadow bg-white/80 backdrop-blur border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
      </div>
    </form>
  );
};

export default SearchBar;