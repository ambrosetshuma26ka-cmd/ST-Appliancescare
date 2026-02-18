import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // --- START: DYNAMIC SEO ENGINE (Invisible Logic) ---
  useEffect(() => {
    const path = location.pathname;
    
    const seoMap = {
      '/': {
        title: 'ST Appliances Care | Expert Fridge & Washing Machine Repairs',
        desc: 'Same-day appliance repairs in Johannesburg & Pretoria. We fix Fridges, Washing Machines, Stoves, and TVs. Call-out fee waived on repair.'
      },
      '/services': {
        title: 'Our Services | Fridge, Freezer, Stove & TV Repairs',
        desc: 'Professional repairs for all major brands: Samsung, Defy, LG, Speed Queen, Bosch. We fix cooling, laundry, and cooking appliances.'
      },
      '/contact': {
        title: 'Contact Us | Book a Repair Technician',
        desc: 'Need a technician? Call 061 483 7013 or book online. We cover Sandton, Midrand, Pretoria, and surrounding areas.'
      },
      '/faq': {
        title: 'FAQ | ST Appliances Care',
        desc: 'Common questions about our appliance repair services, pricing, and warranties.'
      },
      '/terms-conditions': {
        title: 'Terms & Conditions | ST Appliances Care',
        desc: 'Read our service terms, warranty information, and repair policies.'
      },
      '/privacy-policy': {
        title: 'Privacy Policy | ST Appliances Care',
        desc: 'How we handle your data in compliance with the POPI Act.'
      },
      '/cookie-policy': {
        title: 'Cookie Policy | ST Appliances Care',
        desc: 'Information about how we use cookies to improve your experience.'
      },
      '/sitemap': {
        title: 'Sitemap | ST Appliances Care',
        desc: 'Overview of all pages on our website.'
      }
    };

    const currentSEO = seoMap[path] || {
      title: 'ST Appliances Care | #1 Appliance Repairs Gauteng',
      desc: 'Expert repair services for fridges, washing machines, and household appliances in Johannesburg and Pretoria.'
    };

    document.title = currentSEO.title;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', currentSEO.desc);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `https://stappliancescare.co.za${path}`);

    setIsOpen(false);
    
  }, [location]);
  // --- END: DYNAMIC SEO ENGINE ---

  // UPDATED COLORS: Default text is light blue, Hover is Neon Green
  const isActive = (path) => location.pathname === path 
    ? "text-neon-green border-b-2 border-neon-green pb-1" 
    : "text-blue-100 hover:text-neon-green transition-all";

  return (
    // Changed bg-white to bg-deep-blue
    <nav className="bg-deep-blue/95 backdrop-blur-md border-b border-white/10 sticky top-0 z-50 shadow-lg transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img src="/logo.png" alt="ST Appliances" className="h-10 w-auto group-hover:scale-105 transition-transform bg-white rounded-lg p-1" />
            <span className="text-2xl font-bold text-white tracking-tight hidden md:block">
              ST<span className="text-neon-green">APPLIANCES</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-10 font-medium text-sm uppercase tracking-wide">
              <Link to="/" className={`${isActive('/')} transition-colors duration-300`}>Home</Link>
              <Link to="/services" className={`${isActive('/services')} transition-colors duration-300`}>Services</Link>
              <Link to="/faq" className={`${isActive('/faq')} transition-colors duration-300`}>FAQ</Link>
              <Link to="/contact" className={`${isActive('/contact')} transition-colors duration-300`}>Contact</Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-neon-green p-2 transition-colors">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Changed to Dark Blue Background */}
      {isOpen && (
        <div className="md:hidden bg-ocean-lighter border-t border-white/10 shadow-xl absolute w-full left-0">
          <div className="px-4 pt-2 pb-6 space-y-2 text-center">
            <MobileNavLink to="/" onClick={() => setIsOpen(false)}>Home</MobileNavLink>
            <MobileNavLink to="/services" onClick={() => setIsOpen(false)}>Services</MobileNavLink>
            <MobileNavLink to="/faq" onClick={() => setIsOpen(false)}>FAQ</MobileNavLink>
            <MobileNavLink to="/contact" onClick={() => setIsOpen(false)}>Contact</MobileNavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

// Updated Mobile Nav Link colors
const MobileNavLink = ({ to, children, onClick }) => (
  <Link to={to} onClick={onClick} className="block px-3 py-4 rounded-md text-base font-bold text-blue-100 hover:bg-white/10 hover:text-neon-green border-b border-white/5">
    {children}
  </Link>
);

export default Header;