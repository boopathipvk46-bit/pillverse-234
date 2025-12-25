import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const MailIcon = Icons?.Mail || Icons.HelpCircle;

  const handleSubmit = e => {
    e.preventDefault();
    // TODO: Connect newsletter API
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <section className="py-12 px-4">
      <div className="max-w-2xl mx-auto bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-white text-center shadow-lg">
        <MailIcon size={40} className="mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Stay Healthy, Stay Updated</h2>
        <p className="mb-6">Subscribe to get health tips and exclusive offers.</p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            required
          />
          <button type="submit" className="px-6 py-3 rounded-full bg-white text-indigo-600 font-medium hover:bg-gray-100 transition">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSignup;