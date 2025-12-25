import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const ContactForm = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const MailIcon = Icons?.Mail || Icons.HelpCircle;
  const PhoneIcon = Icons?.Phone || Icons.HelpCircle;
  const MapPinIcon = Icons?.MapPin || Icons.HelpCircle;
  const SendIcon = Icons?.Send || Icons.HelpCircle;

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    // TODO: Connect contact API
    console.log('Contact form:', form);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Get in Touch</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full">
                <MailIcon size={18} className="text-indigo-600" />
              </div>
              <div>
                <p className="font-medium text-gray-800">Email</p>
                <p className="text-sm text-gray-600">support@medstore.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full">
                <PhoneIcon size={18} className="text-indigo-600" />
              </div>
              <div>
                <p className="font-medium text-gray-800">Phone</p>
                <p className="text-sm text-gray-600">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full">
                <MapPinIcon size={18} className="text-indigo-600" />
              </div>
              <div>
                <p className="font-medium text-gray-800">Address</p>
                <p className="text-sm text-gray-600">123 Health St, Medical City, MC 12345</p>
              </div>
            </div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 bg-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="your@email.com"
              className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 bg-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">Subject</label>
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject"
              className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 bg-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your message..."
              rows={4}
              className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 bg-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              required
            />
          </div>
          <button type="submit" className="w-full py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition flex items-center justify-center gap-2">
            <SendIcon size={16} />
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;