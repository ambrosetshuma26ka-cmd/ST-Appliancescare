import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-deep-blue text-slate-300 py-16 border-t border-white/10 relative">
      
      {/* Optional: Add a subtle neon top border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-deep-blue via-neon-green to-deep-blue opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4">
        
        {/* Grid: 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
          
          {/* Column 1: Brand & Bio */}
          <div className="flex flex-col items-center md:items-start">
             <div className="flex items-center space-x-2 mb-4">
                 <img src="/logo.png" alt="Logo" className="h-10 bg-white rounded p-1" />
                 <span className="text-xl font-bold text-white tracking-wider">
                   ST<span className="text-neon-green">APPLIANCES</span>
                 </span>
             </div>
             <p className="text-sm text-blue-200/70 leading-relaxed max-w-xs">
               Gauteng's most trusted technical repair team. We specialize in bringing life back to your essential home appliances with speed, precision, and a 6-month warranty.
             </p>
          </div>

          {/* Column 2: Quick Links & Legal */}
          <div>
              <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm border-b md:border-none border-white/10 pb-2 md:pb-0 inline-block md:block">Navigation</h3>
              <ul className="space-y-3 text-sm">
                  <li><Link to="/" className="text-blue-200 hover:text-neon-green transition-colors">Home Page</Link></li>
                  <li><Link to="/services" className="text-blue-200 hover:text-neon-green transition-colors">Our Services</Link></li>
                  <li><Link to="/faq" className="text-blue-200 hover:text-neon-green transition-colors">Common Questions</Link></li>
                  <li><Link to="/terms-conditions" className="text-blue-200 hover:text-neon-green transition-colors font-semibold">Terms & Conditions</Link></li>
                  <li><Link to="/privacy-policy" className="text-blue-200 hover:text-neon-green transition-colors font-semibold">Privacy Policy</Link></li>
                  <li><Link to="/cookie-policy" className="text-blue-200 hover:text-neon-green transition-colors font-semibold">Cookie Policy</Link></li>
              </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div>
               <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm border-b md:border-none border-white/10 pb-2 md:pb-0 inline-block md:block">Contact Us</h3>
               <div className="space-y-4 text-sm">
                 <div className="flex flex-col items-center md:items-start">
                   <span className="text-neon-green text-xs uppercase mb-1 flex items-center gap-2">
                     <Phone size={14} /> Support Line
                   </span>
                   <a href="tel:+27614837013" className="text-white hover:text-neon-green font-mono text-lg transition-colors">+27 61 483 7013</a>
                 </div>
                 
                 <div className="flex flex-col items-center md:items-start">
                   <span className="text-neon-green text-xs uppercase mb-1 flex items-center gap-2">
                     <Mail size={14} /> Email Support
                   </span>
                   <a href="mailto:info@stappliancescare.co.za" className="text-blue-200 hover:text-neon-green transition-colors">info@stappliancescare.co.za</a>
                 </div>

                 <div className="flex flex-col items-center md:items-start">
                   <span className="text-neon-green text-xs uppercase mb-1 flex items-center gap-2">
                     <MapPin size={14} /> Service Area
                   </span>
                   <p className="text-blue-200">Johannesburg, Sandton, Midrand, Pretoria & Surrounds</p>
                 </div>
               </div>
          </div>

        </div>
      
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 text-center text-xs text-blue-400">
          <p>&copy; {new Date().getFullYear()} ST Appliances Care. All rights reserved.</p>
          <p className="mt-2 text-[10px] uppercase tracking-tighter opacity-50">Expert repairs on all major brands</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;