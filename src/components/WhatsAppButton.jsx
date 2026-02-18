import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/27614837013" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3 md:p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center gap-3 border-4 border-white animate-[float_3s_ease-in-out_infinite] group"
    >
      <FaWhatsapp className="text-3xl md:text-4xl" />
      <span className="font-bold hidden md:block pr-2">Chat Now</span>
      
      {/* Tooltip for mobile users who might not see text */}
      <span className="absolute right-full mr-3 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap md:hidden">
        Chat with us
      </span>
    </a>
  );
};

export default WhatsAppButton;