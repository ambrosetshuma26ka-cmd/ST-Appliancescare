import React from 'react';
import { Cookie, MousePointer, Settings } from 'lucide-react';

const CookiePolicy = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      <div className="relative bg-deep-blue py-20 overflow-hidden border-b-4 border-slate-700">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <Cookie className="w-16 h-16 text-white mx-auto mb-6" />
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
            COOKIE <span className="text-slate-400">POLICY</span>
          </h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 -mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            
            <h3 className="text-2xl font-bold text-deep-blue mb-4">What are cookies?</h3>
            <p className="text-slate-600 mb-8 leading-relaxed">
                Cookies are small text files stored on your device (computer, tablet, or mobile) when you visit our website. They help the website function correctly, remember your preferences, and provide us with anonymous usage statistics.
            </p>

            <div className="space-y-6">
                <CookieType 
                    title="Essential Cookies" 
                    icon={<Settings size={20} />}
                    desc="These are necessary for the website to function (e.g., submitting the contact form). You cannot opt-out of these."
                />
                <CookieType 
                    title="Analytics & Marketing" 
                    icon={<MousePointer size={20} />}
                    desc="We use tools like Google Analytics to understand how visitors interact with our site. This data is anonymous and helps us improve our service."
                />
            </div>

            <div className="mt-10 pt-8 border-t border-gray-100">
                <h4 className="font-bold text-slate-800 mb-2">Managing Cookies</h4>
                <p className="text-slate-600 text-sm">
                    Most web browsers allow you to control cookies through their settings preferences. However, limiting cookies may affect the functionality of this website.
                </p>
            </div>

        </div>
      </div>
    </div>
  );
};

const CookieType = ({ title, desc, icon }) => (
    <div className="flex gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
        <div className="mt-1 text-neon-green">{icon}</div>
        <div>
            <h4 className="font-bold text-slate-800">{title}</h4>
            <p className="text-sm text-slate-500 mt-1">{desc}</p>
        </div>
    </div>
);

export default CookiePolicy;