import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X } from 'lucide-react';

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted
    const consent = localStorage.getItem('st_appliances_consent');
    if (!consent) {
      // Small delay for smooth entrance
      setTimeout(() => setIsVisible(true), 1000);
    }
  }, []);

  const handleAccept = () => {
    // Save to browser memory
    localStorage.setItem('st_appliances_consent', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 p-4 animate-fade-in-up">
      <div className="max-w-7xl mx-auto bg-deep-blue/95 backdrop-blur-md border border-neon-green/30 text-white p-6 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)] flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Icon & Text */}
        <div className="flex items-start gap-4">
          <div className="p-3 bg-neon-green/10 rounded-full text-neon-green shrink-0">
            <Cookie size={28} />
          </div>
          <div>
            <h4 className="font-bold text-lg mb-1">We use cookies</h4>
            <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
              We use cookies to ensure you get the best experience, including analytics to improve our repairs service. 
              By continuing, you agree to our <Link to="/cookie-policy" className="text-neon-green underline hover:text-white">Cookie Policy</Link>.
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 w-full md:w-auto">
          <button 
            onClick={handleAccept}
            className="flex-1 md:flex-none px-8 py-3 bg-neon-green text-deep-blue font-bold rounded-xl hover:bg-white transition-colors shadow-lg shadow-neon-green/20"
          >
            Accept All
          </button>
          <button 
            onClick={() => setIsVisible(false)} // Just hides it for this session
            className="p-3 hover:bg-white/10 rounded-xl transition-colors text-slate-400 hover:text-white"
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>

      </div>
    </div>
  );
};

export default CookieConsent;