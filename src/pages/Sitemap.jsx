import React from 'react';
import { Link } from 'react-router-dom';

const Sitemap = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-white mb-8">Sitemap</h1>
      <div className="bg-slate-800 p-8 rounded-lg inline-block pr-20">
        <ul className="space-y-4 text-techBlue">
            <li><Link to="/" className="hover:underline hover:text-white">Home Page</Link></li>
            <li><Link to="/services" className="hover:underline hover:text-white">Our Services</Link></li>
            <li><Link to="/contact" className="hover:underline hover:text-white">Contact Us</Link></li>
            <li><Link to="/faq" className="hover:underline hover:text-white">FAQ</Link></li>
        </ul>
      </div>
    </div>
  );
};

export default Sitemap;